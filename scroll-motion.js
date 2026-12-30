(() => {
'use strict';

// One controller per document. Existing page-specific reveals retain ownership
// of their elements. GSAP drives Lenis through its ticker.
const {Lenis, gsap, ScrollTrigger} = window;
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 1025px) and (hover: hover)');
let lenis, context, tick, scrollListener, refreshTimer, active = false;
const reveals = new Map();

function refresh() {
  if (!active) return;
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    if (!active) return;
    lenis?.resize();
    ScrollTrigger?.refresh();
  }, 120);
}

function start() {
  if (active || preference.matches || !Lenis || !gsap || !ScrollTrigger) return;
  active = true;
  gsap.registerPlugin(ScrollTrigger);
  lenis = new Lenis({
    duration: 1.1,
    easing: t => Math.min(1, 1.001 - 2 ** (-10 * t)),
    smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.2,
    syncTouch: false, autoRaf: false,
    prevent: node => node.matches('.nav-panel, dialog, .studio-client-window')
  });
  scrollListener = () => ScrollTrigger.update();
  lenis.on('scroll', scrollListener);
  tick = time => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);

  context = gsap.context(() => {
    // Footer content on inner pages has no existing entrance controller.
    const targets = document.body.classList.contains('home-page') ? [] :
      [...document.querySelectorAll('.footer-info > h2, .footer-email, .footer-lower, .footer-mark, .footer-bottom')];
    if (document.body.classList.contains('article-page')) {
      targets.push(...document.querySelectorAll('.article-excerpt > p'));
    }
    targets.forEach((element, index) => {
      // Do not hide content already in view on deep links or history restoration.
      if (element.getBoundingClientRect().top < innerHeight * .95) return;
      const heading = element.matches('h2, .footer-mark');
      const tween = gsap.fromTo(element, {
        y: () => matchMedia('(max-width: 700px)').matches ? 12 : heading ? 28 : 20,
        opacity: 0,
        ...(heading ? {clipPath: 'inset(0 0 -12% 0)'} : {})
      }, {
        y: 0, opacity: 1, ...(heading ? {clipPath: 'inset(0 0 -12% 0)'} : {}),
        duration: heading ? .9 : .65, delay: (index % 3) * .08,
        ease: 'power3.out', clearProps: 'transform,opacity,clipPath',
        scrollTrigger: {trigger: element, start: 'top 94%', once: true}
      });
      reveals.set(element, tween);
    });

    if (desktop.matches) {
      // Only stable, overflow-hidden project media receive a small depth shift.
      const images = [...document.querySelectorAll(
        '.home-page .project-grid .project-card img, .case-page .case-gallery .case-wide .case-media img'
      )].slice(0, 2);
      images.forEach(image => {
        image.classList.add('scroll-depth-image');
        gsap.fromTo(image, {'--scroll-drift': '-2%'}, {
          '--scroll-drift': '2%', ease: 'none',
          scrollTrigger: {
            trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: true
          }
        });
      });
    }
  });
  refresh();
}

function stop() {
  if (!active) return;
  active = false;
  clearTimeout(refreshTimer);
  if (tick) gsap.ticker.remove(tick);
  if (lenis) { lenis.off('scroll', scrollListener); lenis.destroy(); }
  context?.revert();
  reveals.clear();
  document.querySelectorAll('.scroll-depth-image').forEach(image => image.classList.remove('scroll-depth-image'));
  lenis = context = tick = scrollListener = undefined;
}

function onAnchor(event) {
  if (!active || !lenis || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href]');
  if (!link || link.target || link.hasAttribute('download')) return;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname ||
      url.search !== location.search || !url.hash) return;
  let target;
  try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch { return; }
  if (!target) return;
  event.preventDefault();
  if (location.hash !== url.hash) {
    try { history.pushState(null, '', url.hash); }
    catch { location.hash = url.hash; }
  }
  const keyboard = event.detail === 0;
  lenis.scrollTo(target, {onComplete: () => {
    if (keyboard && !target.closest('[inert]')) {
      const hadTabindex = target.hasAttribute('tabindex');
      if (!hadTabindex) target.setAttribute('tabindex', '-1');
      target.focus({preventScroll: true});
      if (!hadTabindex) target.addEventListener('blur', () => target.removeAttribute('tabindex'), {once:true});
    }
  }});
}

function onPreference() { stop(); start(); }
function onPageShow(event) {
  if (event.persisted && lenis) {
    lenis.scrollTo(window.scrollY, {immediate:true, force:true});
    refresh();
  }
}
function onPageHide(event) { if (!event.persisted) stop(); }
function onHistoryNavigation() {
  // Cancel any in-flight wheel/anchor interpolation before browser restoration.
  lenis?.scrollTo(window.scrollY, {immediate:true, force:true});
}
function onNativeScroll() {
  // Let browser restoration, focus scrolling and other scripts interrupt inertia.
  if (lenis?.isScrolling === 'smooth' && Math.abs(window.scrollY - lenis.animatedScroll) > 3) {
    lenis.scrollTo(window.scrollY, {immediate:true, force:true});
  }
}
document.addEventListener('click', onAnchor);
document.addEventListener('focusin', event => {
  for (let node = event.target; node instanceof HTMLElement; node = node.parentElement) {
    const tween = reveals.get(node);
    if (tween) { tween.scrollTrigger?.kill(false); tween.progress(1); reveals.delete(node); }
  }
});
document.addEventListener('load', event => { if (event.target instanceof HTMLImageElement) refresh(); }, true);
window.addEventListener('load', refresh);
window.addEventListener('pageshow', onPageShow);
window.addEventListener('pagehide', onPageHide);
window.addEventListener('popstate', onHistoryNavigation);
window.addEventListener('scroll', onNativeScroll, {passive:true});
preference.addEventListener('change', onPreference);
desktop.addEventListener('change', onPreference);
document.fonts?.ready.then(refresh);
start();
})();

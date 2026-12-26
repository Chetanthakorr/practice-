'use strict';
/* Studio-only scroll director. Each group follows its own reference timing.
   Its layout boxes never move, so masks cannot invalidate their own triggers. */
(() => {
  const root = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  // Render the chrome reflections only while the wordmark is on screen.
  const chromeSvg = $('.chrome-wordmark');
  if (chromeSvg) {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let chromeVisible = false;
    const syncChrome = () => {
      if (motion.matches || !chromeVisible || document.hidden) chromeSvg.pauseAnimations();
      else chromeSvg.unpauseAnimations();
    };
    syncChrome();
    new IntersectionObserver(([entry]) => {
      chromeVisible = entry.isIntersecting;
      syncChrome();
    }).observe(chromeSvg);
    motion.addEventListener('change', syncChrome);
    document.addEventListener('visibilitychange', syncChrome);
  }
  const video = $('.mercury video');
  const mercury = video.parentElement;
  let videoVisible = false, videoFrame = 0;
  const animateMercury = () => {
    videoFrame = 0;
    if (!videoVisible || document.hidden || reduced || video.paused) return;
    // The captured sideways morph returns to its opening shape; the
    // upright phase is reconstructed as a continuous, reversible turn.
    const turn = Math.max(0, (video.currentTime - (video.duration - 4.8)) / 4.8);
    const s = Number.isFinite(turn) ? Math.sin(Math.PI * Math.min(1, turn)) ** 2 : 0;
    mercury.style.setProperty('--turn-x', (s * (innerWidth <= 700 ? 3 : 19)) + '%');
    mercury.style.setProperty('--turn-y', (s * 4) + '%');
    mercury.style.setProperty('--turn-angle', (-75 * s) + 'deg');
    mercury.style.setProperty('--turn-scale', 1 + .035 * s);
    videoFrame = requestAnimationFrame(animateMercury);
  };
  function syncVideo() {
    if (reduced || !videoVisible || document.hidden) {
      video.pause(); cancelAnimationFrame(videoFrame); videoFrame = 0;
    } else {
      video.play().then(() => { if (!videoFrame) videoFrame = requestAnimationFrame(animateMercury); }).catch(() => {});
    }
  }
  if (reduced) { video.removeAttribute('autoplay'); video.pause(); }
  else {
    new IntersectionObserver(([entry]) => { videoVisible = entry.isIntersecting; syncVideo(); }).observe(mercury);
    document.addEventListener('visibilitychange', syncVideo);
  }

  const targets = [];
  const addTarget = (trigger, elements, options = {}) => {
    if (!trigger) return;
    targets.push({ trigger, elements, at: .88, done: false, ...options });
  };
  const wrapHeading = (heading) => {
    if (!heading || heading.querySelector('.section-line, .studio-motion-line')) return;
    // Preserve the reference's authored line breaks and mobile-only wrapping.
    const fragments = heading.innerHTML.split(/(<br[^>]*>)/i);
    heading.innerHTML = fragments.map((fragment, i) =>
      i % 2 ? (fragment.includes('wide-only') ? '<br class="wide-only">' : '') :
      '<span class="studio-motion-line"><span class="studio-motion-inner">' + fragment + '</span></span>'
    ).join('');
    // A desktop-only break should otherwise be a normal inline wrap.
    if (heading.querySelector('br.wide-only')) heading.classList.add('studio-flex-lines');
  };
  const markCopy = (element, delay = 0) => {
    if (!element) return;
    element.classList.add('studio-copy-reveal');
    element.style.setProperty('--copy-delay', delay + 'ms');
  };
  function prepareCounter(counter) {
    const value = counter.dataset.count;
    counter.setAttribute('aria-label', value);
    counter.classList.add('studio-roll');
    counter.innerHTML = [...value].map((digit, i) => {
      const end = +digit, start = (end + 5) % 10;
      const numbers = Array.from({length: 6}, (_, n) => (start + n) % 10);
      return '<span class="studio-digit" aria-hidden="true" style="--digit-delay:' + i * 60 +
        'ms"><span class="studio-digit-strip" style="--digit-end:-' + (5/6*100) +
        '%">' + numbers.map(n => '<span>' + n + '</span>').join('') + '</span></span>';
    }).join('');
  }
  $$('.studio-surface .reveal, .studio-cta .reveal').forEach(el => {
    el.classList.add('studio-motion');
    if (el.matches('p')) markCopy(el);
    $$('h2, .team-name h3', el).forEach(wrapHeading);
    if (el.matches('.team-name')) wrapHeading($('h3', el));
    const elements = [...el.children].filter(child => !child.matches('h2, .team-name h3, .studio-num, [data-count]'));
    elements.forEach((child, i) => {
      if (child.matches('div') && child.querySelector('h2')) {
        markCopy($('small', child), 0);
      } else if (child.matches('.studio-cta-detail')) {
        [...child.children].forEach((item, j) => markCopy(item, 180 + j*85));
      } else markCopy(child, child.matches('.team-plus') ? 160 : i*70);
    });
    if (!reduced) $$('[data-count]', el).forEach(prepareCounter);
    const at = el.matches('.studio-rule') ? .91 : el.matches('.team-name') ? .89 : .87;
    addTarget(el, [el], {at});
  });
  // Start pairs from the shared seam in the same animation frame.
  const wide = $('.studio-wide');
  addTarget(wide, [wide], {mask:true, at:.92});
  const pair = $('.studio-gallery-pair');
  addTarget(pair, $$('[data-mask]', pair), {mask:true, at:.89});
  const process = $('.studio-process-photos');
  const [first, second] = $$('div .studio-shot', process);
  const tall = $('.tall-shot', process);
  const firstProcess = targets.length;
  addTarget(first, [first, tall], {mask:true, at:.91});
  addTarget(second, [second], {mask:true, at:.92, after:firstProcess, minGap:340});
  $$('.team-photo[data-mask]').forEach(el => {
    addTarget(el, [el, el.nextElementSibling].filter(Boolean), {mask:true, at:.84});
  });
  const clientWindow = $('.studio-client-window');
  $$('.studio-client-card', clientWindow).forEach((card, i) => card.style.setProperty('--card-delay', Math.min(i, 5)*105 + 'ms'));
  addTarget(clientWindow, [clientWindow], {at:.91});
  const stamp = $('.studio-stamp');
  addTarget(stamp, [stamp, $('.studio-clock')], {at:.90});
  const chrome = $('.studio-chrome');
  addTarget(chrome, [chrome], {at:.91});

  let frame = 0, timer = 0;
  function open(target, immediate = false) {
    target.done = true;
    target.opened = performance.now();
    for (const element of target.elements) {
      if (immediate || reduced) element.classList.add('motion-no-delay');
      element.classList.add(target.mask ? 'mask-open' : 'in-view');
    }
  }
  function check() {
    frame = 0;
    clearTimeout(timer);
    let pendingDelay = Infinity;
    const now = performance.now();
    for (const item of targets) {
      if (item.done) continue;
      const rect = item.trigger.getBoundingClientRect();
      if (reduced || rect.bottom < 0) { open(item, true); continue; }
      if (rect.top > innerHeight * item.at) continue;
      if (item.after !== undefined) {
        const preceding = targets[item.after];
        if (!preceding.done) continue;
        const remaining = item.minGap - (now - preceding.opened);
        if (remaining > 0) { pendingDelay = Math.min(pendingDelay, remaining); continue; }
      }
      open(item);
    }
    if (Number.isFinite(pendingDelay)) timer = setTimeout(schedule, pendingDelay + 15);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(check); }
  const finishIntro = () => root.classList.remove('studio-intro-running');
  root.classList.add('studio-ready', 'studio-entered');
  if (!reduced && !location.hash && scrollY < 10) {
    root.classList.add('studio-intro-running');
    setTimeout(finishIntro, 3300);
    addEventListener('scroll', () => { if (scrollY > 80) finishIntro(); }, {passive:true});
    document.addEventListener('focusin', finishIntro, {once:true});
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule, {passive:true});
   
  addEventListener('pageshow', schedule);
  document.addEventListener('focusin', event => {
    for (const item of targets) {
      if (!item.done && item.elements.some(el => el.contains(event.target))) open(item, true);
    }
  });
  schedule();
})();

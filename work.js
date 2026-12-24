'use strict';
(() => {
  const root = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const media = [...document.querySelectorAll('.work-grain video')];
  const cards = [...document.querySelectorAll('.work-card')];
  const category = document.querySelector('#work-category');
  const search = document.querySelector('#work-search');
  const empty = document.querySelector('.work-empty');
  const status = document.querySelector('#work-status');
  const reset = document.querySelector('#work-reset');
  root.classList.add('work-ready');
  if (!reduced && !location.hash && scrollY < 10) {
    root.classList.add('work-intro');
    const finish = () => root.classList.remove('work-intro');
    setTimeout(finish, 3650);
    addEventListener('scroll', () => { if (scrollY > 65) finish(); },{passive:true});
    document.addEventListener('focusin', finish,{once:true});
  }
  let visible = false;
  const sync = () => media.forEach(video => {
    if (visible && !reduced && !document.hidden) video.play().catch(() => {});
    else video.pause();
  });
  if (!reduced) {
    new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;document.querySelector('.work-hero').classList.toggle('grain-live',visible);sync();}).observe(document.querySelector('.work-hero'));
    document.addEventListener('visibilitychange',sync);
  }
  // A slight top-down wipe follows the card's actual bounds, not its clipped image.
  if (!reduced) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
        entry.target.classList.remove('is-pending');
        observer.unobserve(entry.target);
      }
    }),{threshold:0.015});
    cards.forEach(card => {card.classList.add('is-pending');observer.observe(card);});
    document.addEventListener('focusin',e=>e.target.closest('.work-card')?.classList.remove('is-pending'));
  }
  const filter = () => {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const match = (!category.value || card.dataset.category.split(' ').includes(category.value)) &&
        terms.every(term=>card.dataset.search.toLowerCase().includes(term));
      card.hidden = !match;
      if (match) { count++; card.classList.remove('is-pending'); }
    }
    empty.hidden = count > 0;
    status.textContent = count + (count === 1 ? ' project' : ' projects');
  };
  category.addEventListener('change',filter);
  search.addEventListener('input',filter);
  reset.addEventListener('click',()=>{category.value='';search.value='';filter();search.focus();});
})();

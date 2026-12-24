'use strict';
(() => {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))return;
  // Avoid replaying a completed gallery when returning with browser Back.
  const targets=[...document.querySelectorAll('.case-reveal,.case-gallery-row,.case-next .work-card')];
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting || entry.boundingClientRect.bottom<0){
        entry.target.classList.remove('is-pending');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.035,rootMargin:'0px 0px -5% 0px'});
  for(const el of targets){
    if(el.getBoundingClientRect().bottom>0){el.classList.add('is-pending');observer.observe(el);}
  }
  document.body.classList.add('case-ready');
  document.addEventListener('focusin',event=>event.target.closest('.is-pending')?.classList.remove('is-pending'));
  addEventListener('pageshow',event=>{
    if(event.persisted)document.querySelectorAll('.case-heading h1 span,.case-meta,.case-cover img').forEach(el=>el.style.animation='none');
  });
})();

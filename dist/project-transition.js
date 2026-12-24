'use strict';
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const KEY = 'alta-project-transition';
  const curtain = document.createElement('div');
  curtain.className = 'case-transition';
  curtain.setAttribute('aria-hidden','true');
  document.body.append(curtain);
  let arriving = false, closing = false;
  try {
    const state = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    arriving = state?.url === location.pathname + location.hash && Date.now() - state.time < 8000;
    sessionStorage.removeItem(KEY);
  } catch {}
  if (arriving) {
    document.body.classList.add('case-from-transition');
    curtain.classList.add('is-arriving');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      curtain.classList.remove('is-arriving');
      curtain.classList.add('is-opening');
      setTimeout(()=>curtain.classList.remove('is-opening'),720);
    }));
  }
  document.addEventListener('click',event=>{
    const anchor=event.target.closest('a[data-page-transition]');
    if(!anchor || event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target || anchor.hasAttribute('download'))return;
    const url=new URL(anchor.href,location.href);
    if(url.origin!==location.origin || url.pathname===location.pathname)return;
    event.preventDefault();
    if(closing)return;
    closing=true;
    curtain.classList.remove('is-opening','is-arriving');
    requestAnimationFrame(()=>curtain.classList.add('is-closing'));
    setTimeout(()=>{
      try{sessionStorage.setItem(KEY,JSON.stringify({url:url.pathname+url.hash,time:Date.now()}));}catch{}
      location.assign(url.href);
    },490);
  });
  addEventListener('pageshow',event=>{
    if(event.persisted){closing=false;curtain.className='case-transition';document.body.classList.remove('case-from-transition');}
  });
})();

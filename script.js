'use strict';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
body.classList.add('js-ready');
// The homepage owns its continuous intro timeline; inner pages are ready immediately.
if (!body.classList.contains('home-page')) body.classList.add('intro-exit','loaded');

const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
const panel = document.getElementById('nav-panel');
function setMenu(open) {
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  nav.classList.toggle('open',open);
  panel.inert=!open;
}
toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){setMenu(false);toggle.focus();}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

document.querySelectorAll('.section-head h2').forEach(h=>{
  const lines=h.innerHTML.split(/<br\s*\/?\s*>/i);
  h.innerHTML=lines.map(line=>'<span class="section-line"><span>'+line+'</span></span>').join('');
});




const pendingInnerReveals = new Set();
const innerRevealFallback = body.matches('.studio-page,.contact-page,.blog-page:not(.article-page)');
function revealTarget(target) {
    if(target.classList.contains('in-view')){pendingInnerReveals.delete(target);observe.unobserve(target);return;}
    target.classList.add('in-view');
    const counter=target.querySelector('[data-count]');
    if(counter && !reduced){
      const end=Number(counter.dataset.count);
      const steps=Array.from({length:Math.floor(end/10)+1},(_,i)=>i*10);
      if(steps.at(-1)!==end)steps.push(end);
      counter.setAttribute('aria-label',String(end));
      counter.classList.add('roll-window');
      counter.innerHTML='<span class="roll-strip">'+steps.map(n=>'<span aria-hidden="true">'+n+'</span>').join('')+'</span>';
      const strip=counter.firstElementChild;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        strip.style.transform='translateY(-'+((steps.length-1)/steps.length*100)+'%)';
      }));
    }
    pendingInnerReveals.delete(target);
    observe.unobserve(target);
}
const observe = new IntersectionObserver(entries => {
  for(const entry of entries) if (entry.isIntersecting) revealTarget(entry.target);
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>{
  if (!body.classList.contains('studio-page') || !el.closest('.studio-surface, .studio-cta')) {
    observe.observe(el);
    if(innerRevealFallback)pendingInnerReveals.add(el);
  }
});
// Fast scrolling, anchor jumps and keyboard focus can skip an observer threshold.
// Keep the normal entrance timing, but never leave passed content hidden.
if(innerRevealFallback){
  let revealFrame=0;
  const revealPassed=()=>{
    revealFrame=0;
    for(const target of pendingInnerReveals)if(target.getBoundingClientRect().bottom<=0)revealTarget(target);
  };
  const scheduleReveal=()=>{if(pendingInnerReveals.size&&!revealFrame)revealFrame=requestAnimationFrame(revealPassed);};
  window.addEventListener('scroll',scheduleReveal,{passive:true});
  window.addEventListener('pageshow',scheduleReveal);
  document.addEventListener('focusin',event=>{
    for(const target of pendingInnerReveals)if(target.contains(event.target))revealTarget(target);
  });
  scheduleReveal();
}
document.querySelectorAll('.faq-list details').forEach(d=>d.addEventListener('toggle',()=>{
  if(d.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==d)other.open=false;});
}));


// The reference uses a three-card depth stack: all cards turn the same
// way and separate diagonally upwards, with the leading image lower left.
document.querySelectorAll('.service-row').forEach(row=>{
 const stack=row.querySelector('.service-stack');
 function setActive(active){row.classList.toggle('stack-open',active);stack.setAttribute('aria-expanded',String(active));}
 row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')setActive(true)});
 row.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!stack.matches(':focus-visible'))setActive(false)});
 stack.addEventListener('focus',()=>{if(stack.matches(':focus-visible'))setActive(true)});
 stack.addEventListener('blur',()=>{if(!row.matches(':hover'))setActive(false)});
 stack.addEventListener('click',e=>{if(e.detail===0||matchMedia('(hover: none)').matches)setActive(!row.classList.contains('stack-open'));});
 stack.addEventListener('keydown',e=>{if(e.key==='Escape'){setActive(false);}});
});

const testimonials=[
  {quote:'“The brand film paid for itself at the trade show — buyers kept asking who made it. Calm process, early delivery, zero drama.”',name:'Mara Silva',role:'Founder, Basalt Outerwear'},
  {quote:'Identity, imagery and content — one coherent visual language.',name:'Alta studio',role:'Project note'},
  {quote:'A consistent system that works long after launch.',name:'Alta studio',role:'Project note'}
];
document.querySelectorAll('[data-quote]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-quote]').forEach(el=>{el.classList.toggle('active',el===btn);el.setAttribute('aria-pressed',String(el===btn));});
  const t=testimonials[Number(btn.dataset.quote)];
  document.getElementById('quote').textContent=t.quote;
  document.getElementById('quote-name').textContent=t.name;
  document.getElementById('quote-role').textContent=t.role;
}));

document.querySelectorAll('[data-journal-url]').forEach(element=>element.addEventListener('click',()=>{location.href=element.dataset.journalUrl;}));

const details={
  mira:{title:'Mira Eyewear',label:'Selected work / Art direction & photography',img:'mira.jpg',copy:'A focused visual study of eyewear through portraiture, confident styling and clean composition.'},
  neo:{title:'NeoYokoto',label:'Selected work / Content systems',img:'neoyokoto.jpg',copy:'Street culture and automotive detail come together in an identity made to live beyond a single image.'},
  meridian:{title:'Meridian Automotive',label:'Selected work / Art direction',img:'meridian.jpg',copy:'A restrained automotive visual language, centered on material, motion and form.'},
  pulse:{title:'Pulse Club',label:'Selected work / Brand identity',img:'pulse.jpg',copy:'An identity with a strong graphic pulse and a distinctive monochrome visual direction.'},
  russells:{title:'Russells',label:'Selected work / Brand identity',img:'russells.jpg',copy:'A geometric identity translated into dimensional signage and a tactile built environment.'},
  basalt:{title:'Basalt',label:'Selected work / Art Direction & Photography',img:'work/basalt.jpg',copy:'Basalt — Art Direction & Photography, 2025.'},
  kano:{title:'Kano',label:'Selected work / Content Systems',img:'work/kano.jpg',copy:'Kano — Content Systems, 2026.'},
  studio116:{title:'Studio 116',label:'Selected work / Content Systems',img:'work/studio116.jpg',copy:'Studio 116 — Content Systems, 2025.'},
  founder:{title:'Caprice Kim',label:'Alta / Studio',img:'caprice.jpg',copy:'Founder and creative director of Alta, an independent creative studio.'},
  talvinder:{title:'Talvinder Gray',label:'Alta / Content Systems Lead',img:'studio/talvinder.jpg',copy:'Content Systems Lead at Alta.'},
  omar:{title:'Omar Haddad',label:'Alta / Photographer',copy:'Photographer at Alta.'},
  amira:{title:'Amira Volkova',label:'Alta / Design Director',img:'studio/amira.jpg',copy:'Design Director at Alta.'},
  leo:{title:'Leo Tanaka',label:'Alta / Motion Designer',copy:'Motion Designer at Alta.'},
  blog1:{title:'Why we stopped presenting three options',label:'Process / Mar 18, 2025',img:'blog-process.jpg',copy:'A considered creative direction begins with research and shared decisions. The design should be a system of choices that support one another.'},
  blog2:{title:'A brand is an identity you create',label:'Identity / Jan 16, 2024',img:'blog-identity.jpg',copy:'An identity is built intentionally, not added at the end. It is the way a business expresses itself through every meaningful touchpoint.'},
  privacy:{title:'Privacy Policy',label:'Alta',copy:'The original policy text is not available in the reference recording. This reconstruction does not send form data to a server.'},
  terms:{title:'Terms & Conditions',label:'Alta',copy:'The original terms were not visible in the reference recording. Please contact the studio for the current terms of any engagement.'}
};
const dialog=document.getElementById('detail-dialog');
let lastTrigger;
document.querySelectorAll('[data-detail]').forEach(btn=>btn.addEventListener('click',()=>{
  let data=details[btn.dataset.detail];if(!data)return;
  if(body.classList.contains('home-page') && btn.dataset.detail==='founder') {
    data={...data,title:btn.querySelector('strong').textContent,label:'HolyKnot / Studio',copy:btn.querySelector('small').textContent};
  }
  if(body.classList.contains('contact-page') && btn.dataset.detail==='founder') {
    const caption=btn.closest('.contact-portrait')?.querySelector('figcaption');
    if(caption) data={...data,title:caption.querySelector('strong').textContent,
      label:'HolyKnot / Studio',copy:caption.querySelector('span').textContent};
  }
  // The policy text still requires owner approval; only correct the brand label
  // on the three audited pages.
  if(body.matches('.studio-page,.contact-page,.blog-page:not(.article-page)') &&
     ['privacy','terms'].includes(btn.dataset.detail)) data={...data,label:'HolyKnot'};
  lastTrigger=btn;
  document.getElementById('detail-title').textContent=data.title;
  document.getElementById('detail-label').textContent=btn.dataset.detailLabel || data.label;
  document.getElementById('detail-copy').textContent=data.copy;
  const img=document.getElementById('detail-img');const image=btn.dataset.detailImage || data.img;img.hidden=!image;if(image) img.src='assets/'+image;
  img.alt=data.title;
  document.getElementById('detail-action').hidden=!data.img;
  dialog.showModal();
}));
dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>lastTrigger?.focus());
document.getElementById('detail-action').addEventListener('click',()=>dialog.close());

const contact=document.getElementById('contact-form');
document.querySelectorAll('[data-plan][href^="#"]').forEach(a=>a.addEventListener('click',()=>{contact.elements.message.value='I’m interested in the '+a.dataset.plan+' plan.\n';}));
function emailForm(form,subject,content) {
  const status=form.querySelector('.form-status');
  status.textContent='Your draft is ready in your email app. Send it there to complete your request.';
  const link=document.createElement('a');
  const recipient=document.querySelector('.footer-email a[href^="mailto:"]')?.getAttribute('href');
  link.href=(recipient || 'mailto:altastudio@gmail.com')+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(content);
  link.click();
}
contact.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(contact);emailForm(contact,'Project inquiry — '+f.get('name'),'Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\n\n'+f.get('message'));});
const subscribe=document.getElementById('subscribe-form');
subscribe?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(subscribe);const brand='HolyKnot';emailForm(subscribe,brand+' newsletter subscription request','Please subscribe me to the '+brand+' newsletter.\n\nName: '+f.get('name')+'\nEmail: '+f.get('email'));});

if(!reduced){
 const rowObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('row-visible');rowObserver.unobserve(e.target)}
 }),{threshold:.12});
 document.querySelectorAll('.service-row').forEach(row=>{row.classList.add('motion-pending');rowObserver.observe(row)});
}


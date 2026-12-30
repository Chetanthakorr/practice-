import {spawn} from 'node:child_process';
import {mkdtemp, rm, readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const profile=await mkdtemp(path.join(tmpdir(),'holyknot-scroll-'));
const chrome=process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const server=spawn(process.execPath,['serve.mjs','--port','4183','--host','127.0.0.1'],{stdio:'ignore'});
const browser=spawn(chrome,['--headless=new','--no-sandbox','--disable-gpu','--no-first-run',
  '--remote-debugging-port=9243',`--user-data-dir=${profile}`,'about:blank'],{stdio:'ignore'});
let ws;
try {
  let target;
  for(let i=0;i<100&&!target;i++){
    try{target=(await (await fetch('http://127.0.0.1:9243/json/list')).json()).find(t=>t.type==='page');}catch{}
    if(!target)await sleep(200);
  }
  if(!target)throw Error('Chrome unavailable');
  ws=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
  let id=0;const pending=new Map(),errors=[];
  ws.onmessage=e=>{
    const m=JSON.parse(e.data);
    if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}}
    else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
    else if(m.method==='Network.responseReceived'&&m.params.response.status>=400)errors.push(m.params.response.url+' '+m.params.response.status);
  };
  const send=(method,params={})=>new Promise((resolve,reject)=>{
    const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));
  });
  const evaluate=async expression=>{
    const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const assert=(v,m)=>{if(!v)throw Error(m);};
  await send('Runtime.enable');await send('Page.enable');await send('Network.enable');
  const pages=(await readdir('.')).filter(f=>f.endsWith('.html')).sort();
  for(const [width,reduce] of process.env.QA_FOCUS ? [] : [[1440,false],[768,false],[390,false],[390,true]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:false});
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:reduce?'reduce':'no-preference'}]});
    for(const page of pages){
      errors.length=0;
      const url=`http://127.0.0.1:4183/${page}?test=${width}-${Number(reduce)}#nav`;
      await send('Page.navigate',{url});
      let ready=false;
      for(let i=0;i<100&&!ready;i++){
        try{ready=await evaluate(`location.href===${JSON.stringify(url)} && document.readyState==='complete' && !!window.gsap && !!window.ScrollTrigger`);}catch{}
        if(!ready)await sleep(100);
      }
      assert(ready,`${page}: libraries failed to load`);
      await sleep(180);
      const state=await evaluate(`({lenis:document.documentElement.classList.contains('lenis'),width:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,menu:!!document.querySelector('.menu-toggle'),height:document.documentElement.scrollHeight})`);
      assert(state.lenis===!reduce,`${page}: unexpected Lenis state`);
      assert(state.width<=state.viewport+2,`${page}: horizontal overflow ${state.width}/${state.viewport}`);
      assert(state.menu,`${page}: menu missing`);
      if(width===1440&&!reduce){
        await evaluate(`window.scrollSamples=[];window.addEventListener('scroll',()=>scrollSamples.push(scrollY),{passive:true})`);
        await send('Input.dispatchMouseEvent',{type:'mouseWheel',x:700,y:500,deltaY:600,deltaX:0});
        await sleep(130);
        const early=await evaluate('scrollY');await sleep(1300);const late=await evaluate('scrollY');
        const samples=await evaluate('scrollSamples');
        assert(late>0&&(early<late||new Set(samples).size>2),`${page}: wheel did not interpolate (${early}, ${late}; ${samples.slice(0,12)})`);
        const sections=await evaluate(`(()=>{window.sections=[...document.querySelectorAll('main section')];return sections.length})()`);
        for(let i=0;i<sections;i++){
          await evaluate(`sections[${i}].scrollIntoView({behavior:'instant',block:'center'})`);
          await sleep(70);
        }
      }
      await evaluate(`window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})`);
      await sleep(160);
      const footer=await evaluate(`(()=>{let n=document.querySelector('footer');return !n||n.getBoundingClientRect().top<innerHeight})()`);
      assert(footer,`${page}: footer unreachable`);
      const menu=await evaluate(`(()=>{let t=document.querySelector('.menu-toggle'),p=document.querySelector('#nav-panel');t.click();let open=t.getAttribute('aria-expanded')==='true'&&!p.inert;document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return open&&p.inert})()`);
      assert(menu,`${page}: menu failed`);
      assert(errors.length===0,`${page}: ${errors.join('; ')}`);
    }
    console.log(`${pages.length} pages passed at ${width}px (${reduce?'reduced':'normal'} motion).`);
  }
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:850,deviceScaleFactor:1,mobile:false});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  async function visit(page,tag) {
    await send('Page.navigate',{url:`http://127.0.0.1:4183/${page}?${tag}=1#nav`});
    for(let i=0;i<100;i++){
      if(await evaluate(`location.search===${JSON.stringify('?'+tag+'=1')} && document.readyState==='complete' && document.documentElement.classList.contains('lenis')`))return;
      await sleep(100);
    }
    throw Error('Failed to load '+page);
  }
  await visit('project-mira.html','gallery');
  await evaluate(`document.querySelector('.case-gallery-row').scrollIntoView({behavior:'instant',block:'center'})`);
  await sleep(1100);
  assert(await evaluate(`!document.querySelector('.case-gallery-row').classList.contains('is-pending')`),'Project gallery reveal did not open');
  await visit('Craft.html','filter');
  assert(await evaluate(`(()=>{let s=document.querySelector('#work-search'),cards=[...document.querySelectorAll('.work-card')];s.value='Mira';s.dispatchEvent(new Event('input'));let n=cards.filter(c=>!c.hidden).length;document.querySelector('#work-reset').click();return n>0&&n<cards.length&&cards.every(c=>!c.hidden)})()`),'Work filter or reset failed');
  await send('Page.navigate',{url:'http://127.0.0.1:4183/index.html?anchors=1#nav'});
  for(let i=0;i<100;i++){
    if(await evaluate(`location.search==='?anchors=1' && document.readyState==='complete' && document.documentElement.classList.contains('lenis')`))break;
    await sleep(100);
  }
  await evaluate(`document.querySelector('.scroll-arrow').click()`);
  await sleep(1600);
  const anchor=await evaluate(`({hash:location.hash,top:document.querySelector('#clients').getBoundingClientRect().top,y:scrollY,margin:getComputedStyle(document.querySelector('#clients')).scrollMarginTop,padding:getComputedStyle(document.documentElement).scrollPaddingTop})`);
  assert(anchor.hash==='#clients' && Math.abs(anchor.top-parseFloat(anchor.margin)-parseFloat(anchor.padding))<5,
    'Homepage anchor did not reach its target: '+JSON.stringify(anchor));
  const navPosition=await evaluate(`document.querySelector('.nav').getBoundingClientRect().top`);
  assert(navPosition>=0&&navPosition<100,'Floating navigation moved off screen');
  await evaluate('history.back()');await sleep(700);
  assert(await evaluate(`location.hash==='#nav'`),'Back navigation did not restore the hash');
  await evaluate('history.forward()');await sleep(700);
  assert(await evaluate(`location.hash==='#clients'`),'Forward navigation did not restore the hash');
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await sleep(300);
  assert(await evaluate(`!document.documentElement.classList.contains('lenis') && !document.querySelector('.scroll-depth-image')`),
    'Live reduced-motion change did not clean up');

  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await send('Page.navigate',{url:'http://127.0.0.1:4183/index.html?touch=1#nav'});
  for(let i=0;i<100;i++){
    if(await evaluate(`location.search==='?touch=1' && document.readyState==='complete'`))break;
    await sleep(100);
  }
  await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:180,y:650}]});
  for(let i=1;i<=8;i++){
    await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:180,y:650-i*45}]});
    await sleep(30);
  }
  await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(500);
  assert(await evaluate('scrollY>0'),'Native touch scroll failed');
  const fileURL=pathToFileURL(path.resolve('index.html')).href+'#nav';
  await send('Page.navigate',{url:fileURL});
  let fileReady=false;
  for(let i=0;i<100&&!fileReady;i++){
    try{fileReady=await evaluate(`location.protocol==='file:' && document.readyState==='complete' && document.documentElement.classList.contains('lenis') && !!window.ScrollTrigger`);}catch{}
    if(!fileReady)await sleep(100);
  }
  assert(fileReady,'Direct file preview did not load scroll libraries');
  console.log('Anchor, history, fixed navigation, live reduced-motion, native touch and file preview checks passed.');
} finally {
  ws?.close();browser.kill();server.kill();await sleep(500);
  await rm(profile,{recursive:true,force:true,maxRetries:4}).catch(()=>{});
}

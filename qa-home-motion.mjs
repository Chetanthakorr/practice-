import {spawn} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const profile = await mkdtemp(path.join(tmpdir(), 'holyknot-motion-'));
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const server = spawn(process.execPath, ['serve.mjs', '--port', '4182', '--host', '127.0.0.1'], {stdio:'ignore'});
const browser = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run',
  '--remote-debugging-port=9242', `--user-data-dir=${profile}`, 'about:blank'], {stdio:'ignore'});
let ws;
try {
  let target;
  for (let i=0; i<100 && !target; i++) {
    try { target = (await (await fetch('http://127.0.0.1:9242/json/list')).json()).find(t=>t.type==='page'); } catch {}
    if (!target) await sleep(200);
  }
  if (!target) throw Error('Chrome debugging endpoint unavailable');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
  let id=0;
  const pending=new Map(), errors=[];
  ws.onmessage=e=>{
    const m=JSON.parse(e.data);
    if (m.id) {
      const p=pending.get(m.id);
      if (p) {pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}
    } else if (m.method==='Runtime.exceptionThrown') {
      errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    } else if (m.method==='Network.loadingFailed' && !m.params.canceled) {
      errors.push(m.params.errorText);
    }
  };
  const send=(method,params={})=>new Promise((resolve,reject)=>{
    const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));
  });
  const evaluate=async expression=>{
    const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const assert=(value,message)=>{if(!value)throw Error(message);};
  await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');
  for (const [width,reduce] of [[1440,false],[390,false],[390,true]]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:false});
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:reduce?'reduce':'no-preference'}]});
    await send('Page.navigate',{url:'http://127.0.0.1:4182/index.html'});
    let ready=false;
    for(let i=0;i<100&&!ready;i++){
      try {ready=await evaluate(`location.pathname==='/index.html' && document.readyState==='complete' && !!document.querySelector('[data-home-motion] , .home-page .footer')`);} catch {}
      if(!ready)await sleep(100);
    }
    assert(ready,'Homepage did not load');
    await sleep(reduce?500:4700);
    const menu=await evaluate(`(()=>{let b=document.querySelector('.menu-toggle'),p=document.querySelector('#nav-panel');b.click();return b.getAttribute('aria-expanded')==='true'&&!p.inert})()`);
    assert(menu,'Menu did not open'); await sleep(650);
    const closed=await evaluate(`(()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return document.querySelector('#nav-panel').inert&&document.querySelector('.menu-toggle').getAttribute('aria-expanded')==='false'})()`);
    assert(closed,'Menu did not close');
    const count=await evaluate(`(()=>{window.motionTargets=[...document.querySelectorAll('[data-home-motion], .reveal')];return motionTargets.length})()`);
    assert(reduce ? count>0 : count>15,'Expected homepage reveal targets');
    for(let i=0;i<count;i++){
      await evaluate(`motionTargets[${i}].scrollIntoView({behavior:'instant',block:'center'})`);
      await sleep(130);
    }
    await sleep(1100);
    const reveals=await evaluate(`motionTargets.filter(e=>!e.classList.contains('in-view')&&!e.classList.contains('home-motion-visible')).map(e=>e.className)`);
    assert(reduce || reveals.length===0,`Untriggered reveals: ${reveals.join(', ')}`);
    if (width===1440 && !reduce) {
      await evaluate(`document.querySelector('.project-card').scrollIntoView({behavior:'instant',block:'center'})`);
      await sleep(1200);
      const point=await evaluate(`(()=>{let r=document.querySelector('.project-card').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...point});
      await sleep(850);
      assert(await evaluate(`(()=>{let c=document.querySelector('.project-card');return c.matches(':hover')&&getComputedStyle(c.querySelector('.project-arrow')).opacity==='1'&&getComputedStyle(c.querySelector('img')).transform!=='none'})()`),
        'Project hover did not reveal its controls');
      await evaluate(`document.querySelector('.service-row').scrollIntoView({behavior:'instant',block:'center'})`);
      await sleep(300);
      const service=await evaluate(`(()=>{let r=document.querySelector('.service-stack').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...service});
      await sleep(500);
      assert(await evaluate(`document.querySelector('.service-row').classList.contains('stack-open')`),
        'Service artwork did not expand on hover');
      assert(await evaluate(`(()=>{let b=document.querySelector('[data-detail]'),d=document.querySelector('#detail-dialog');b.click();let ok=d.open;d.close();return ok})()`),
        'Detail dialog did not open');
    }
    const checks=await evaluate(`(()=>{let ds=[...document.querySelectorAll('.faq-list details')];ds[0].querySelector('summary').click();ds[1].querySelector('summary').click();let q=document.querySelector('[data-quote="1"]');q.click();return {faq:ds[1].open,quote:q.classList.contains('active'),reduced:!document.querySelector('[data-home-motion]')}})()`);
    await sleep(150);
    assert(checks.faq&&checks.quote,'FAQ or testimonial interaction failed');
    assert(!reduce||checks.reduced,'Reduced motion still uses scroll animation');
    assert(await evaluate(`document.querySelectorAll('.faq-list details[open]').length===1`),
      'FAQ did not close previous answer');
    console.log(`Homepage ${width}px, ${reduce?'reduced':'normal'} motion: ${count} targets, menu, FAQ and testimonials passed.`);
  }
  assert(errors.length===0,`Browser errors: ${errors.join('; ')}`);
} finally {
  ws?.close();browser.kill();server.kill();await sleep(500);
  await rm(profile,{recursive:true,force:true,maxRetries:4}).catch(()=>{});
}

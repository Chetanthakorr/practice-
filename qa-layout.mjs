import {spawn} from 'node:child_process';
import {mkdtemp, mkdir, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';

const wait=ms=>new Promise(r=>setTimeout(r,ms));
const profile=await mkdtemp(path.join(tmpdir(),'holyknot-layout-'));
const server=spawn(process.execPath,['serve.mjs','--port','4186','--host','127.0.0.1'],{stdio:'ignore'});
const chrome=spawn(process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ['--headless=new','--no-sandbox','--disable-gpu','--no-first-run','--remote-debugging-port=9246',`--user-data-dir=${profile}`,'about:blank'],{stdio:'ignore'});
let ws;
try {
  let tab;
  for(let i=0;i<100&&!tab;i++){
    try{tab=(await(await fetch('http://127.0.0.1:9246/json/list')).json()).find(t=>t.type==='page')}catch{}
    if(!tab)await wait(150);
  }
  if(!tab)throw Error('Chrome unavailable');
  ws=new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
  let id=0;const pending=new Map(),errors=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text)};
  const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
  const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value};
  await send('Runtime.enable');await send('Page.enable');
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  const pages=process.env.QA_LAYOUT_PAGES?.split(',')||['index.html'];
  for(const page of pages)for(const [width,height] of [[1280,720],[1024,768],[390,844]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
    await send('Page.navigate',{url:`http://127.0.0.1:4186/${page}?layout=${width}`});
    for(let i=0;i<100;i++){try{if(await evaluate(`location.search==='?layout=${width}' && location.pathname==='/${page}' && document.readyState==='complete'`))break}catch{}await wait(100)}
    await evaluate('document.fonts.ready.then(()=>true)');await wait(300);
    const data=await evaluate(`(()=>{const rect=e=>{let r=e.getBoundingClientRect(),s=getComputedStyle(e);return {text:e.innerText?.slice(0,35),x:Math.round(r.x),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height),size:s.fontSize,weight:s.fontWeight,line:s.lineHeight,font:s.fontFamily}};return {viewport:[innerWidth,innerHeight],scrollWidth:document.documentElement.scrollWidth,headings:[...document.querySelectorAll('h1,h2')].filter(e=>e.getBoundingClientRect().width>0).map(rect),sections:[...document.querySelectorAll('main section')].map(e=>{let r=e.getBoundingClientRect();return [e.id||e.className,Math.round(r.y+scrollY),Math.round(r.height)]})}})()`);
    if(process.env.QA_LAYOUT_REPORT) {
      await writeFile(process.env.QA_LAYOUT_REPORT + '-' + page + '-' + width + '.json',
        JSON.stringify({page,width,...data},null,2));
    }
    console.log(page, width, 'scroll width', data.scrollWidth, 'hero', data.headings[0]?.size);
    if(process.env.QA_LAYOUT_SHOTS&&width===1280){
      const dir=path.join('.qa-screenshots',process.env.QA_LAYOUT_SHOTS,page.replace('.html',''));await mkdir(dir,{recursive:true});
      const selectors=page==='index.html'?['.hero','.clients','.work','.results','.services','.studio','.testimonials','.pricing','.faq','.journal','.footer']:['main','.footer'];
      for(const selector of selectors){
        if(!await evaluate(`!!document.querySelector(${JSON.stringify(selector)})`))continue;
        await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({behavior:'instant',block:'start'})`);await wait(180);
        const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile(path.join(dir,selector.replace(/[^a-z0-9]/gi,'')+'.png'),Buffer.from(shot.data,'base64'));
      }
    }
  }
  if(errors.length)throw Error(errors.join('; '));
}finally{
  ws?.close();chrome.kill();server.kill();await wait(500);
  if(path.dirname(profile)===tmpdir()&&path.basename(profile).startsWith('holyknot-layout-'))
    await Promise.race([rm(profile,{recursive:true,force:true,maxRetries:2}).catch(()=>{}),wait(1500)]);
}
process.exit(0);

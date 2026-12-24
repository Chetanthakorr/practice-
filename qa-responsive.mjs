import {spawn} from 'node:child_process';
import {mkdtemp,rm,readdir,mkdir,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';

const chrome=process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile=await mkdtemp(path.join(tmpdir(),'holyknot-qa-'));
const server=spawn(process.execPath,['serve.mjs','--port','4179','--host','127.0.0.1'],{stdio:'ignore'});
const browser=spawn(chrome,['--headless=new','--no-sandbox','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=9239',`--user-data-dir=${profile}`,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  let target;
  for(let i=0;i<100&&!target;i++){
    try {target=(await (await fetch('http://127.0.0.1:9239/json/list')).json()).find(t=>t.type==='page');} catch {}
    if(!target)await sleep(200);
  }
  if(!target)throw Error('Chrome debugging endpoint unavailable');
  ws=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
  let id=0;const pending=new Map();let errors=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+': '+(m.params.exceptionDetails.exception?.description||''));};
  const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));});
  const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
  await send('Runtime.enable');await send('Page.enable');
  const motion=process.env.QA_MOTION==='1';
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:motion?'no-preference':'reduce'}]});
  const pages=(await readdir('.')).filter(f=>f.endsWith('.html')&&(!process.argv[2]||f===process.argv[2])).sort();
  const widths=[320,360,375,390,430,568,600,768,844,1024,1280,1366,1440,1920,2560];
  const localLinks=new Set();
  for(const page of pages){
    errors=[];await send('Page.navigate',{url:'http://127.0.0.1:4179/'+page});
    for(let i=0;i<100;i++){if(await evaluate(`location.pathname === ${JSON.stringify('/'+page)} && document.readyState === 'complete'`))break;await sleep(100);}
    if(motion)await sleep(4200);
    for(const width of widths){
      const height=width===568?320:width===844?390:width<700?800:900;
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});await sleep(60);
      const result=await evaluate(`(()=>{const w=document.documentElement.clientWidth;const bad=[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.visibility!=='hidden'&&s.display!=='none'&&r.width>0&&r.height>0&&(r.right>w+2||r.left< -2)&&!e.closest('.marquee,.loader,.hero,svg,canvas,[aria-hidden="true"]')}).slice(0,6).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'',right:Math.round(e.getBoundingClientRect().right),left:Math.round(e.getBoundingClientRect().left)}));return {scroll:document.documentElement.scrollWidth,w,bad};})()`);
      if(process.env.QA_SCREENSHOTS&&page==='index.html'&&[320,768,1440].includes(width)){
        await mkdir(process.env.QA_SCREENSHOTS,{recursive:true});
        const shot=await send('Page.captureScreenshot',{format:'png'});
        await writeFile(path.join(process.env.QA_SCREENSHOTS,`home-${width}.png`),Buffer.from(shot.data,'base64'));
      }
      if(result.scroll>result.w+2)console.log(JSON.stringify({page,width,...result}));
    }
    const checks=await evaluate(`(()=>{const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav'),panel=document.querySelector('#nav-panel');if(!toggle||!nav||!panel)return {menu:false};toggle.click();const opened=toggle.getAttribute('aria-expanded')==='true'&&!panel.inert;document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return {menu:opened&&toggle.getAttribute('aria-expanded')==='false'&&panel.inert,links:[...document.querySelectorAll('a[href],img[src],script[src],link[rel=stylesheet][href]')].map(e=>e.href||e.src).filter(u=>u&&new URL(u).origin===location.origin).map(u=>new URL(u).pathname)};})()`);
    if(!checks.menu)console.log(JSON.stringify({page,issue:'Menu open/escape failed'}));
    for(const link of checks.links||[])localLinks.add(link);
    if(errors.length)console.log(JSON.stringify({page,errors}));
  }
  for(const link of localLinks){const response=await fetch('http://127.0.0.1:4179'+link);if(!response.ok)console.log(JSON.stringify({brokenLink:link,status:response.status}));}
  console.log(`Checked ${pages.length} pages at ${widths.length} widths in Chrome (${motion?'normal':'reduced'} motion).`);
} finally {ws?.close();browser.kill();server.kill();await sleep(500);await rm(profile,{recursive:true,force:true,maxRetries:4}).catch(()=>{});}

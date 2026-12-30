import http from 'node:http';
import path from 'node:path';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const types={'.webm':'video/webm','.ttf':'font/ttf','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const arg=(name)=>{const i=process.argv.indexOf(name);return i>=0?process.argv[i+1]:undefined};
const port=Number(arg('--port')||process.env.PORT||4173);
const host=arg('--host')||'0.0.0.0';
http.createServer(async (req,res)=>{
 try {
  const url=new URL(req.url,'http://localhost');
  if (url.pathname === '/favicon.ico') {res.writeHead(204).end();return;}
  const relative=decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
  const file=path.resolve(root,'.'+relative);
  if (!file.startsWith(root+path.sep)) {res.writeHead(403).end();return;}
  const data=await readFile(file);
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);
 } catch {res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found');}
}).listen(port,host,()=>console.log('Alta running on http://localhost:'+port));

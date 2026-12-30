import {mkdir,cp,rm,readdir} from 'node:fs/promises';
await import('./generate-projects.mjs');
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
const sourceFiles=(await readdir('.')).filter(name=>/\.(html|css|js)$/.test(name));
for (const name of [...sourceFiles,'assets','vendor']) await cp(name,'dist/'+name,{recursive:true});
console.log('Static production build complete: dist/');

import {readFile,writeFile} from 'node:fs/promises';
import {projects} from './project-data.mjs';
const work=await readFile(new URL('./Craft.html',import.meta.url),'utf8');
const home=await readFile(new URL('./index.html',import.meta.url),'utf8');
const header=work.match(/<header class="nav"[\s\S]*?<\/header>/)[0].replace('aria-current="page"','aria-current="location"');
const footer=work.match(/<footer class="footer[\s\S]*?<\/footer>/)[0].replace('aria-current="page"','aria-current="location"');
const dialog=work.match(/<dialog[\s\S]*?<\/dialog>/)[0];
const faq=home.replace(/<!--[\s\S]*?-->/g,'').match(/<div class="faq container section-space" id="faq">[\s\S]*?(?=<\/section>)/)[0];
const escape=(value)=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(media,loading='lazy')=>`<img src="assets/${escape(media.src)}" alt="${escape(media.alt)}" loading="${loading}" decoding="async" style="--media-position:${media.position};--media-zoom:${media.zoom}">`;
const marker=(n,title)=>`<div class="case-marker case-reveal"><span>(${n})</span><h2>${title}</h2></div>`;
const row=(title,paragraphs)=>`<div class="case-row case-reveal"><h3>${title}</h3><div class="case-row-copy">${paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}</div></div>`;
for (const [i,p] of projects.entries()){
 const next=projects[(i+1)%projects.length];
 const nextCard=work.match(new RegExp('<a[^>]+href="project-'+next.slug+'\\.html"[^>]*>[\\s\\S]*?<\\/a>'))?.[0];
 if(!nextCard)throw new Error('Missing work card: '+next.slug);
 const content=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#f2f2f2"><meta name="description" content="${escape(p.intro)}">
<title>${escape(p.name)} — Alta®</title>
<link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="work.css"><link rel="stylesheet" href="project-detail.css"><link rel="stylesheet" href="holyknot-visual.css">
<link rel="preload" href="assets/inter-regular.ttf" as="font" type="font/ttf" crossorigin>
<script src="script.js" defer></script><script src="project-transition.js" defer></script><script src="project-detail.js" defer></script>
<link rel="stylesheet" href="vendor/lenis/lenis.css"><link rel="stylesheet" href="scroll-motion.css"><link rel="stylesheet" href="inner-calibration.css">
<script src="vendor/lenis/lenis.iife.js" defer></script><script src="vendor/gsap/gsap.min.js" defer></script><script src="vendor/gsap/ScrollTrigger.min.js" defer></script><script src="scroll-motion.js" defer></script>
</head><body class="case-page" data-project="${p.slug}">
${header}
<main><div class="case-surface">
<section class="case-hero container" aria-labelledby="case-title">
  <div class="case-heading"><h1 id="case-title"><span>${escape(p.name)}</span></h1><div class="case-meta"><span>(01)</span><span>${escape(p.category)}</span><span>${p.year}</span></div></div>
  <div class="case-hero-grid">
    <div class="case-intro case-reveal"><div><small>//&nbsp; Overview</small><p>${escape(p.intro)}</p></div><div class="case-facts"><div><small>//&nbsp; Scope</small><ul>${p.scope.map(s=>`<li>${escape(s)}</li>`).join('')}</ul></div>${p.timeline?`<div><small>//&nbsp; Timeline</small><p>${escape(p.timeline)}</p></div>`:''}</div></div>
    <figure class="case-cover case-media" data-direction="top">${img(p.cover,'eager')}</figure>
  </div>
</section>
<section class="case-overview container" aria-label="Project overview">${marker('02','Overview')}${row('Challenge',[p.challenge])}${row('Solution',[p.solution])}${row('Process',p.process)}</section>
<section class="case-gallery container" aria-label="${escape(p.name)} gallery">
${p.gallery.map(g=>`<div class="case-gallery-row ${g.media.length===2?'case-pair':'case-wide'}" data-direction="${g.direction}">${g.media.map((m,k)=>`<figure class="case-media" data-direction="${g.direction==='center'?(k===0?'left':'right'):g.direction}">${img(m)}</figure>`).join('')}</div>`).join('\n')}
</section>
<section class="case-conclusion container" aria-label="Final thoughts">${marker('03','Final Thoughts')}${row('Conclusion',[p.conclusion])}</section>
<section class="case-next container" aria-labelledby="next-heading"><div class="case-next-header case-reveal"><span class="case-next-label">Alta®</span><div><h2 id="next-heading">Next Project</h2><a class="case-view-all" href="Craft.html#all-projects" data-page-transition>View all <span>↗</span></a></div></div>${nextCard}</section>
${faq}
</div>${footer}</main>${dialog}
</body></html>`;
 await writeFile(new URL('./project-'+p.slug+'.html',import.meta.url),content);
}
console.log('Generated '+projects.length+' case studies.');

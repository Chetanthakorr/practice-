/* One continuous ink surface. Geometry from hero-contours.js is visual
   measurement data, not video frames or a pre-recorded animation. */
(() => {
  'use strict';
  const hero = document.querySelector('.home-page .hero');
  if (!hero) return;
  const canvas = hero.querySelector('#wave');
  const context = canvas.getContext('2d', {alpha:false});
  const page = document.body;
  const nav = document.querySelector('.nav');
  const wordmark = hero.querySelector('.hero-intro-wordmark');
  const letters = [...wordmark.querySelectorAll(':scope > * > span')];
  const lines = [...hero.querySelectorAll('.hero-line > span')];
  const captions = [...hero.querySelectorAll('.hero-bottom > div')];
  const arrow = hero.querySelector('.scroll-arrow');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const START_EXPANSION=2.73, END_EXPANSION=3.33, END_INTRO=4.25, CYCLE=25;
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,v)=>{const q=clamp((v-a)/(b-a));return q*q*(3-2*q);};
  const progress=(from,to,t)=>clamp((t-from)/(to-from));
  const out=(from,to,t)=>1-Math.pow(1-progress(from,to,t),3.2);
  function curve(a,y) {
    const k=clamp(y)*(a.length-1), i=Math.floor(k), f=k-i;
    const v0=a[Math.max(0,i-1)],v1=a[i],v2=a[Math.min(a.length-1,i+1)],v3=a[Math.min(a.length-1,i+2)];
    return .5*((2*v1)+(-v0+v2)*f+(2*v0-5*v1+4*v2-v3)*f*f+(-v0+3*v1-3*v2+v3)*f*f*f);
  }
  // Time interpolation uses smooth curves with the recording's rapid final
  // stretch. Every envelope is still free to be resampled at any viewport.
  function expansionAt(t) {
    let i=0;while(i<ALTA_EXPANSION.length-2&&t>ALTA_EXPANSION[i+1][0])i++;
    const a=ALTA_EXPANSION[i],b=ALTA_EXPANSION[i+1],p=progress(a[0],b[0],t);
    return {left:mix(a[1],b[1],p),right:mix(a[2],b[2],p),
      top:x=>mix(curve(a[3],x),curve(b[3],x),p),
      bottom:x=>mix(curve(a[4],x),curve(b[4],x),p)};
  }



  // index.html the hero section i want this wave first top colour should be this  #d62828    rest dont change anything 
  function waveAt(t) {
    const q=((t%CYCLE)+CYCLE)%CYCLE;
    let i=0;while(i<ALTA_WAVE.length-1&&q>ALTA_WAVE[i+1][0])i++;
    const a=ALTA_WAVE[i],b=ALTA_WAVE[(i+1)%ALTA_WAVE.length];
    const p=progress(a[0],i===ALTA_WAVE.length-1?CYCLE:b[0],q);


    // The final five seconds return smoothly to the opening ribbon.
    const k=i===ALTA_WAVE.length-1?smooth(0,1,p):p;
    return {left:0,right:1,top:x=>mix(curve(a[1],x),curve(b[1],x),k),bottom:()=>1.57};
  }
  // Measurements: top edge crosses 50% ink about 20px into its feather;
  // the lower band becomes gray about 0.28 viewport heights below that edge.
  const N=2048, edge=new Float32Array(N), shade=new Float32Array(N), rim=new Float32Array(N);
  for(let i=0;i<N;i++){
    const d=(i/(N-1)-.5)*1.4;
    edge[i]=smooth(-.046,.046,d);
    // A soft #D47F4B crest fades into the original charcoal body.
    rim[i]=smooth(-.065,-.008,d)*(1-smooth(-.008,.065,d));
    // Right after unfolding the underside of the black ribbon opens to gray.
    shade[i]=mix(25,78,smooth(.20,.35,d))-8*smooth(.045,.16,d)*(1-smooth(.19,.28,d));
  }
  const lookup=d=>clamp(Math.round((.5+d/1.4)*(N-1)),0,N-1);
  let w=0,h=0,aspect=1,unit=1,xScale=1,yScale=1,data,noise,top,bottom,side,slopes,lowerSlopes;
  let visible=true,raf=0,lastDraw=-Infinity,epoch=performance.now(),lastTime=0,finished=false;
  const initialSkip=reduce.matches||location.hash.length>1||scrollY>20;
  function resize() {
    const r=canvas.getBoundingClientRect();
    if(!r.width||!r.height)return;
    aspect=r.width/r.height;unit=Math.min(r.height,r.width*.85);
    yScale=unit/r.height;xScale=yScale*1.958/aspect;
    // Keep CSS-sized geometry independent from canvas pixel density.
    const scale=Math.min(.55,1000/r.width,660/r.height);
    w=Math.max(1,Math.round(r.width*scale));h=Math.max(1,Math.round(r.height*scale));
    canvas.width=w;canvas.height=h;
    data=context.createImageData(w,h);noise=new Float32Array(w*h);
    top=new Float32Array(w);bottom=new Float32Array(w);side=new Float32Array(w);
    slopes=new Float32Array(w);lowerSlopes=new Float32Array(w);
    let seed=44071;
    for(let i=0;i<noise.length;i++){seed=(Math.imul(1664525,seed)+1013904223)|0;noise[i]=((seed>>>24)-127.5)/127.5;}
  }
  function lens(t) {
    const fold=smooth(.51,.65,t),drift=smooth(.65,START_EXPANSION,t);
    // Sharp fold then a much slower slight diagonal contraction.
    const a=mix(.258,mix(.182,.134,drift),fold),b=mix(.258,mix(.072,.047,drift),fold);
    const angle=fold*mix(.829,.604,drift);
    const cx=.5+(mix(.503,mix(.435,.444,drift),fold)-.5)*xScale;
    const cy=.5+(mix(.502,mix(.625,.674,drift),fold)-.5)*yScale;
    return {a,b,cx,cy,cos:Math.cos(angle),sin:Math.sin(angle),ink:mix(23,46,drift*fold)};
  }
  function draw(t) {
    if(!data)return;
    const pixels=data.data;
    const isLens=t<START_EXPANSION+.065;
    const blend=smooth(START_EXPANSION,START_EXPANSION+.065,t);
    const scene=t<END_EXPANSION?expansionAt(Math.max(START_EXPANSION,t)):waveAt(t-END_EXPANSION);
    const lx=mix(xScale,1,smooth(3.02,END_EXPANSION,t));
    const ly=mix(yScale,1,smooth(3.02,END_EXPANSION,t));
    const left=.5+(scene.left-.5)*lx,right=.5+(scene.right-.5)*lx;
    const ink=lens(Math.min(t,START_EXPANSION));
    const paper=mix(250,245,smooth(3.07,3.30,t));
    const base=mix(ink.ink,25,smooth(START_EXPANSION,3.04,t));
    const setWave=blend>0;
    if(setWave) {
      for(let x=0;x<w;x++) {
        const u=x/Math.max(1,w-1),f=clamp((u-left)/Math.max(.001,right-left));
        top[x]=.5+(scene.top(f)-.5)*ly;bottom[x]=.5+(scene.bottom(f)-.5)*ly;
        // A portrait viewport cannot use the widescreen wave amplitude as-is.
        const portrait=smooth(.95,.45,aspect)*smooth(3.04,END_EXPANSION,t);
        top[x]=mix(top[x],.64+(top[x]-.64)*.48,portrait);
        side[x]=t>=3.297 ? mix(Math.min(u-left,right-u)*aspect,.45,smooth(3.297,END_EXPANSION,t)):Math.min(u-left,right-u)*aspect;
      }
      const dx=aspect*2/Math.max(1,w-1);
      for(let x=0;x<w;x++){
        const l=Math.max(0,x-1),r=Math.min(w-1,x+1);
        const s=(top[r]-top[l])/dx,b=(bottom[r]-bottom[l])/dx;
        slopes[x]=Math.max(.8,1/Math.sqrt(1+s*s));lowerSlopes[x]=Math.max(.8,1/Math.sqrt(1+b*b));
      }
    }
    // The steady field no longer needs an outer lens mask. Keep the  
    // per-pixel pass small and consistent on lower-powered devices.
    if(t>=END_EXPANSION){
      for(let y=0;y<h;y++){
        const v=y/Math.max(1,h-1);
        for(let x=0;x<w;x++){
          const idx=y*w+x,i=idx*4,grit=noise[idx],d=v-top[x];
          const a=edge[lookup(d+grit*.005)];
          const gray=mix(245,shade[lookup(d+grit*.008)],a)+grit*(.7+4*a+3*(4*a*(1-a)));
          const tint=rim[lookup(d+grit*.005)];
          pixels[i]=mix(gray,212+grit*4,tint);
          pixels[i+1]=mix(gray,127+grit*4,tint);
          pixels[i+2]=mix(gray,75+grit*4,tint);pixels[i+3]=255;
        }
      }
      context.putImageData(data,0,0);
      return;
    }
    const warm=smooth(3.02,3.29,t);
    const edgeScale=isLens?yScale:mix(yScale,1,warm);
    for(let y=0;y<h;y++){
      const v=y/Math.max(1,h-1);
      const py=(v-ink.cy)/yScale;
      for(let x=0;x<w;x++){
        const u=x/Math.max(1,w-1),idx=y*w+x,i=idx*4,grit=noise[idx];
        let d=-1,depth=0;
        if(isLens) {
          const px=(u-ink.cx)*aspect/yScale;
          const rx=px*ink.cos+py*ink.sin,ry=-px*ink.sin+py*ink.cos;
          const qx=rx/ink.a,qy=ry/ink.b,k0=Math.sqrt(qx*qx+qy*qy);
          const k1=Math.sqrt((qx/ink.a)**2+(qy/ink.b)**2);
          // Elliptical signed distance keeps the fold's feather coherent.
          d=(k1>1e-5?k0*(1-k0)/k1:ink.b)*yScale;
        }
        if(setWave){
          const dt=(v-top[x])*slopes[x],db=(bottom[x]-v)*lowerSlopes[x];
          depth=v-top[x];
          let dw=Math.min(dt,db,side[x]);
          // While the ribbon is stretching, the side tips retain their soft,
          // almost transparent edges. Full width follows without a hard cut.
          if(t<3.297)dw-=Math.max(0,.006-Math.max(0,side[x]))*.35;
          d=isLens?mix(d,dw,blend):dw;
        }
        const dNorm=d/Math.max(.35,edgeScale);
        let opacity=edge[lookup(dNorm+grit*.006)];
        if(setWave&&t<3.297){
          // The expanding tips have no abrupt rectangular edge: thin contour
          // ends dissipate into the surrounding paper.
          const tip=smooth(-.014,.024,side[x])*smooth(0,.023,bottom[x]-top[x]);
          opacity*=mix(1,tip,blend*(1-smooth(3.263,3.297,t)));
        }
        const internal=depth+grit*.008;
        const fill=mix(base,shade[lookup(internal)],warm);
        const grain=0.7+4.5*opacity+3.5*(4*opacity*(1-opacity));
        const gray=clamp(mix(paper,fill,opacity)+grit*grain,0,255);
        const tint=warm*rim[lookup(dNorm+grit*.006)];
        pixels[i]=mix(gray,212+grit*4,tint);
        pixels[i+1]=mix(gray,127+grit*4,tint);
        pixels[i+2]=mix(gray,75+grit*4,tint);pixels[i+3]=255;
      }
    }
    context.putImageData(data,0,0);
  }
  function animateText(t) {
    const logoFade=1-smooth(2.73,3.39,t);
    wordmark.style.opacity=String(logoFade);
    letters.forEach((el,i)=>{
      const p=out(1.03+i*.065,1.30+i*.065,t);
      el.style.opacity=String(smooth(0,.8,p));
      el.style.transform='translateY('+((1-p)*102)+'%)';
    });
    const navP=out(3.30,3.72,t);
    nav.style.opacity=String(navP);nav.style.transform='translate(-50%,'+(-28*(1-navP))+'px)';
    lines.forEach((el,i)=>{
      const p=out(3.29+i*.12,3.78+i*.12,t);
      el.style.opacity=String(smooth(0,.85,p));
      el.style.transform='translateY('+((1-p)*105)+'%)';
    });
    const ap=out(3.56,4.02,t);
    arrow.style.opacity=String(ap);arrow.style.transform='translateY('+((1-ap)*16)+'px)';
    captions.forEach((el,i)=>{
      const p=out(3.72+i*.08,4.04+i*.07,t);
      el.style.opacity=String(p);el.style.transform='translateY('+((1-p)*13)+'px)';
    });
  }
  function finish(){
    if(finished)return;
    finished=true;page.classList.remove('hero-intro-active');
    page.classList.add('loaded','intro-exit');nav.inert=false;
    wordmark.style.display='none';
    for(const el of [nav,...lines,...captions,arrow]){
      el.style.removeProperty('opacity');el.style.removeProperty('transform');
    }
  }
  function render(t){
    lastTime=t;
    if(t<END_INTRO&&!finished)animateText(t);
    else finish();
    draw(t);
  }
  function frame(now) {
    const t=(now-epoch)/1000;
    if(!finished||visible&&!document.hidden){
      if(now-lastDraw>=32){render(t);lastDraw=now;}
    }
    if(!reduce.matches)raf=requestAnimationFrame(frame);
  }
  function start(){
    if(!context){document.documentElement.classList.remove('hero-pending');page.classList.add('loaded','intro-exit','hero-fallback');return;}
    resize();
    if(initialSkip){epoch=performance.now()-END_INTRO*1000;render(END_INTRO);if(!reduce.matches)raf=requestAnimationFrame(frame);}
    else {page.classList.add('hero-intro-active');nav.inert=true;epoch=performance.now();render(0);raf=requestAnimationFrame(frame);}
    document.documentElement.classList.remove('hero-pending');
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;}).observe(hero);
    let resizer;
    new ResizeObserver(()=>{clearTimeout(resizer);resizer=setTimeout(()=>{resize();draw(lastTime);},80);}).observe(hero);
    reduce.addEventListener('change',()=>{
      cancelAnimationFrame(raf);if(reduce.matches)render(END_INTRO);
      else {epoch=performance.now()-Math.max(END_INTRO,lastTime)*1000;raf=requestAnimationFrame(frame);}
    });
  }
  start();
})();

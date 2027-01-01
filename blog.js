/* Reference-fitted spherical luminance projection. The underlying direction is
   a continuously rotating 3D unit vector, not a rotated bitmap or movie. */
(() => {
  'use strict';
  const page=document.body,canvas=document.getElementById('journal-globe');
  if(!canvas)return;
  const globe=canvas.parentElement,nav=document.querySelector('.nav');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const skip=reduce.matches||location.hash.length>1||scrollY>20;
  if(!skip){page.classList.add('journal-intro');nav.inert=true;}
  const ctx=canvas.getContext('2d',{alpha:false});
  const TAU=2*Math.PI,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const keys=[[0.0,0.00899,-0.56499],[0.4,0.08258,-0.5679],[0.8,0.15139,-0.57245],[1.2,0.22749,-0.57922],[1.8,0.33736,-0.59183],[2.2,0.41579,-0.60221],[3.2,0.62962,-0.63336],[4.2,0.86629,-0.66628],[5.2,1.11622,-0.6919],[6.2,1.37308,-0.70584],[7.2,1.60974,-0.70803],[8.2,1.83188,-0.70326],[9.2,2.02472,-0.69644],[10.2,2.19185,-0.69207],[11.2,2.34624,-0.69428],[12.2,2.48694,-0.70571],[15.0,2.99064,-0.83933],[16.0,3.22548,-0.90986],[17.0,3.56742,-0.97705],[20.5,4.25,-0.95],[24.5,5.06,-0.76],[28.5,5.9,-0.6],[30.5,6.29218,-0.56499]];
  const period=keys.at(-1)[0];
  // Time-aware Hermite interpolation preserves angular velocity between the
  // measured poses, including the wraparound of the full revolution.
  function key(i,j){
    if(i<0)return keys[keys.length-2][j]-(j===0?period:j===1?TAU:0);
    if(i>=keys.length)return keys[1][j]+(j===0?period:j===1?TAU:0);
    return keys[i][j];
  }
  function axisAt(t){
    t=((t%period)+period)%period;
    let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
    const a=keys[i],b=keys[i+1],dt=b[0]-a[0],p=clamp((t-a[0])/dt);
    const h00=2*p*p*p-3*p*p+1,h10=p*p*p-2*p*p+p,h01=-2*p*p*p+3*p*p,h11=p*p*p-p*p;
    function interp(j){
      const m0=(b[j]-key(i-1,j))/(b[0]-key(i-1,0));
      const m1=(key(i+2,j)-a[j])/(key(i+2,0)-a[0]);
      return h00*a[j]+h10*dt*m0+h01*b[j]+h11*dt*m1;
    }
    const azimuth=interp(1),tilt=interp(2),radius=Math.cos(tilt);
    return [radius*Math.cos(azimuth),Math.sin(tilt),radius*Math.sin(azimuth)];
  }
  // Fitted shared reflectance ramp: dark base, broad high-luminance band,
  // then the softer gray side when that pole turns towards the camera.

  const LUT_N=4096,material=new Float32Array(LUT_N);
  for(let i=0;i<LUT_N;i++){
    const q=i/(LUT_N-1)*2-1;
    material[i]=15.8714+214.738*Math.exp(-(((q-.504)/.3768)**2))+72.3698/(1+Math.exp(-(q-.6476)/.0852));
  }
  let size=0,data,normX,normY,normZ,coverage,rim,noise,depthCorrection,rimSheen,indices;
  let visible=true,frame=0,last=-Infinity,epoch=performance.now(),lastTime=0;
  function allocate(){
    if(!ctx)return;
    // Fine grain at native CSS pixel density; cap on high-DPR devices.
    const width=globe.getBoundingClientRect().width;
    size=Math.max(1,Math.round(Math.min(690,width*Math.min(devicePixelRatio||1,1.25))));
    canvas.width=canvas.height=size;data=ctx.createImageData(size,size);
    const count=size*size;
    normX=new Float32Array(count);normY=new Float32Array(count);normZ=new Float32Array(count);
    coverage=new Float32Array(count);rim=new Float32Array(count);noise=new Float32Array(count);depthCorrection=new Float32Array(count);rimSheen=new Float32Array(count);
    const inside=[];let seed=246891;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const i=y*size+x,p=2*(x+.5)/size-1,q=2*(y+.5)/size-1,r2=p*p+q*q;
      const cov=clamp((1-Math.sqrt(r2))*size*.5+.5);
      const k=i*4;data.data[k]=data.data[k+1]=data.data[k+2]=10;data.data[k+3]=255;
      if(!cov)continue;
      const z=Math.sqrt(Math.max(0,1-r2));
      normX[i]=p;normY[i]=q;normZ[i]=z;coverage[i]=cov;
      rim[i]=.86+.14*Math.pow(z,.1);depthCorrection[i]=9*Math.pow(z,.65)-6;rimSheen[i]=Math.exp(-z*22)*.12;
      seed=(Math.imul(1664525,seed)+1013904223)|0;
      noise[i]=((seed>>>24)-127.5)/127.5;
      inside.push(i);
    }
    indices=new Uint32Array(inside);
  }
  function draw(t){
    if(!data)return;
    lastTime=t;const [ax,ay,az]=axisAt(t),pixels=data.data;
    for(let j=0;j<indices.length;j++){
      const i=indices[j],k=i*4,z=normZ[i];
      const q=normX[i]*ax+normY[i]*ay+z*az;
      const v=material[clamp(Math.round((q+1)*.5*(LUT_N-1)),0,LUT_N-1)];
      // The dark edge merges into the backdrop; the lit edge has the
      // reference's faint silver rim and fine speckled grain.
      const darkCorrection=(1-clamp((v-18)/35))*depthCorrection[i];
      const sheen=Math.max(0,v-120)*rimSheen[i];
      const tone=10+(v-10)*rim[i]+darkCorrection+sheen;
      const grain=noise[i]*(2.6+4.5*clamp((tone-25)/220));
      const value=clamp(lerp(10,tone+grain,coverage[i]),0,255);
      pixels[k]=pixels[k+1]=pixels[k+2]=value;
    }
    ctx.putImageData(data,0,0);
  }
  function tick(now){
    if(visible&&!document.hidden&&now-last>=32){
      draw(Math.max(0,(now-epoch)/1000-.4));last=now;
    }
    if(!reduce.matches)frame=requestAnimationFrame(tick);
  }
  if(ctx){allocate();draw(skip?6.2:0);if(!reduce.matches)frame=requestAnimationFrame(tick);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;}).observe(globe);
    let resizeTimer;
    new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{allocate();draw(lastTime);},70)}).observe(globe);
    reduce.addEventListener('change',()=>{cancelAnimationFrame(frame);if(reduce.matches){draw(6.2);finishIntro();}else {epoch=performance.now()-lastTime*1000;frame=requestAnimationFrame(tick);}});
  }
  function finishIntro(){page.classList.remove('journal-intro');nav.inert=false;document.documentElement.classList.remove('journal-pending');}
  document.documentElement.classList.remove('journal-pending');
  if(!skip)setTimeout(finishIntro,3950);else finishIntro();
  // Newsletter reveal is local and only triggers once upon entering view.
  const appear=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('journal-in-view');appear.unobserve(entry.target);}
  },{threshold:.12});
  document.querySelectorAll('.journal-reveal').forEach(node=>appear.observe(node));
  // Touch: first tap reveals the same preview as a pointer hover, second tap
  // follows the article link. Keyboard users can follow links normally.
  if(matchMedia('(hover:none)').matches){
    const tiles=[...document.querySelectorAll('.journal-tile')];
    tiles.forEach(tile=>tile.querySelector('a').addEventListener('click',event=>{
      if(event.detail===0||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      if(!tile.classList.contains('preview-open')){event.preventDefault();tiles.forEach(other=>other.classList.toggle('preview-open',other===tile));}
    }));
  }
})();

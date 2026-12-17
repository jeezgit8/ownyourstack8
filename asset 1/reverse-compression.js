(()=>{'use strict';
const lms=document.getElementById('lms'),crm=document.getElementById('crm');if(!lms||!crm)return;
const $=(s,e=document)=>e.querySelector(s),stage=$('.ar-stage',lms),journey=$('.ar-journey',lms),model=$('.ar-model',lms),scene=$('.ws-scene',lms),inner=$('.crm-editorial-inner',crm),image=$('.crm-editorial-product img',crm),support=$('.crm-end',crm),caption=$('.crm-editorial-product figcaption',crm);
const root=document.documentElement,mq=matchMedia('(min-width:1000px) and (min-height:760px) and (prefers-reduced-motion:no-preference)');
const bg=document.createElement('div'),surface=document.createElement('div'),layer=document.createElement('div'),screen=image.cloneNode(false);bg.className='rc-bg';surface.className='rc-surface';layer.className='rc-screen';screen.alt='';screen.removeAttribute('id');screen.removeAttribute('loading');layer.append(screen);surface.append(layer);for(const el of [bg,surface]){el.setAttribute('aria-hidden','true');el.inert=true;stage.append(el);}
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},ease=(p,a,b)=>smooth((p-a)/(b-a)),lerp=(a,b,t)=>a+(b-a)*t;
function quadRect(cx,cy,w,h){return [[cx-w/2,cy-h/2],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx-w/2,cy+h/2]];}
function mixQuad(a,b,t){return a.map((v,i)=>[lerp(v[0],b[i][0],t),lerp(v[1],b[i][1],t)]);}
function homography(pts,W,H){const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=pts,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,det=dx1*dy2-dx2*dy1;let g=0,h=0;if(Math.abs(det)>1e-8){g=(dx3*dy2-dx2*dy3)/det;h=(dx1*dy3-dx3*dy1)/det;}const a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,f=y3-y0+h*y3;return `matrix3d(${a/W},${d/W},0,${g/W},${b/H},${f/H},0,${h/H},0,0,1,0,${x0},${y0},0,1)`;}
let active=false,enabled=false,extra=0,metrics=null,raf=0,innerY=0;
const head=()=>parseFloat(getComputedStyle(stage).top)||0;
window.__rcRunwayLength=()=>enabled?extra:0;
function reset(){if(!active)return;active=false;metrics=null;innerY=0;lms.classList.remove('rc-active');crm.classList.remove('rc-active');surface.style.visibility='hidden';crm.inert=false;for(const p of ['--rc-transform','--rc-model-alpha','--rc-copy-alpha','--rc-copy-y','--rc-bg-alpha','--rc-bg-width','--rc-bg-height','--rc-bg-top'])lms.style.removeProperty(p);for(const p of ['--rc-inner-y','--rc-entry','--rc-support','--rc-caption'])crm.style.removeProperty(p);}
function progress(){return clamp(1-(journey.getBoundingClientRect().bottom-stage.offsetHeight-head())/Math.max(1,extra));}
function measure(){
 // Use the live monitor's completed native pose and the real CRM layout; no duplicated content sections.
 lms.style.setProperty('--rc-transform','none');const b=stage.getBoundingClientRect(),r=scene.getBoundingClientRect(),m=model.getBoundingClientRect(),ir=inner.getBoundingClientRect(),f=image.getBoundingClientRect();
 const W=b.width,H=b.height,iw=Math.min(r.width,r.height*1.5),ih=iw/1.5,ix=r.left-b.left+(r.width-iw)/2,iy=r.top-b.top+(r.height-ih)/2;
 const pts=[[.181,.165],[.835,.083],[.812,.713],[.144,.702]].map(([x,y])=>[ix+x*iw,iy+y*ih]);
 const cx=pts.reduce((s,v)=>s+v[0],0)/4,cy=pts.reduce((s,v)=>s+v[1],0)/4,sw=Math.max(...pts.map(v=>v[0]))-Math.min(...pts.map(v=>v[0])),sh=Math.max(...pts.map(v=>v[1]))-Math.min(...pts.map(v=>v[1]));
 const ratio=sw/Math.max(1,sh),smallW=Math.min(W*.35,H*.39*ratio,sw*.94),smallH=smallW/ratio;
 // At the end of the overlapped runway, CRM's native sticky inner is at the same header offset as the LMS stage.
 const end=quadRect(f.left-b.left+f.width/2,f.top-ir.top+f.height/2,f.width,f.height);
 const pad=parseFloat(getComputedStyle(crm).paddingTop)||0;
 lms.style.setProperty('--rc-bg-width',crm.offsetWidth+'px');lms.style.setProperty('--rc-bg-height',crm.offsetHeight+'px');lms.style.setProperty('--rc-bg-top',-pad+'px');
 return{W,H,pts,cx,cy,mx:m.left-b.left,my:m.top-b.top,sc:smallW/Math.max(1,sw),smallW,smallH,end,supportBottom:support.getBoundingClientRect().bottom-ir.top,captionTop:caption.getBoundingClientRect().top-ir.top,finalRadius:parseFloat(getComputedStyle(image).borderRadius)||8};
}
function paint(t){
 if(!active){active=true;lms.classList.add('rc-active');crm.classList.add('rc-active');crm.inert=true;}
 if(!metrics)metrics=measure();const m=metrics,W=m.W,H=m.H;if(W<1||H<1)return;
 // Exact V3 preview timing: hold intact monitor; center it; switch the screen; then remove the shell.
 const settle=ease(t,.07,.37),turn=ease(t,.66,.80),shell=ease(t,.56,.74),out=ease(t,.045,.235),reveal=ease(t,.395,.55),arrive=ease(t,.77,.995),bg=ease(t,.56,.83),entry=ease(t,.80,.975);
 const sc=lerp(1,m.sc,settle),dx=(W/2-m.mx-(m.cx-m.mx)*m.sc)*settle,dy=(H/2-m.my-(m.cy-m.my)*m.sc)*settle;
 const live=m.pts.map(([x,y])=>[m.mx+dx+(x-m.mx)*sc,m.my+dy+(y-m.my)*sc]);
 const small=quadRect(W/2,H/2,m.smallW,m.smallH),aspect=1200/573,flat=quadRect(W/2,H/2,m.smallW,m.smallW/aspect),q=mixQuad(mixQuad(mixQuad(live,small,turn),flat,turn),m.end,arrive);
 lms.style.setProperty('--rc-transform',`translate3d(${dx}px,${dy}px,0) scale(${sc})`);lms.style.setProperty('--rc-model-alpha',String(1-shell));lms.style.setProperty('--rc-copy-alpha',String(1-out));lms.style.setProperty('--rc-copy-y',`${-14*out}px`);lms.style.setProperty('--rc-bg-alpha',String(bg));
 // Position the native CRM content at its future sticky location without affecting document layout.
 const nativeTop=inner.getBoundingClientRect().top-innerY;innerY=stage.getBoundingClientRect().top-nativeTop;crm.style.setProperty('--rc-inner-y',innerY+'px');
 const top=Math.min(...q.map(v=>v[1])),bottom=Math.max(...q.map(v=>v[1]));
 crm.style.setProperty('--rc-entry',String(entry));crm.style.setProperty('--rc-support',String(t>=.995?1:ease(t,.78,.98)*ease(top-m.supportBottom,0,Math.max(4,Math.min(15,m.end[0][1]-m.supportBottom)))));crm.style.setProperty('--rc-caption',String(t>=.995?1:ease(t,.88,.99)*ease(m.captionTop-bottom,0,Math.max(4,Math.min(12,m.captionTop-m.end[2][1])))));
 surface.style.visibility=reveal>0?'visible':'hidden';surface.style.transform=homography(q,1200,740);
 const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),pw=(len(q[0],q[1])+len(q[3],q[2]))/2,ph=(len(q[0],q[3])+len(q[1],q[2]))/2;
 layer.style.setProperty('--rc-image-height',`${100*lerp(Math.min(1,(pw/Math.max(1,ph))/aspect),1,arrive)}%`);
 surface.style.borderRadius=`${m.finalRadius*(1200/Math.max(1,pw))*ease(t,.68,.995)}px`;
 const edge=-8+116*reveal;layer.style.maskImage=reveal>0&&reveal<1?`linear-gradient(90deg,#000 ${edge-8}%,transparent ${edge+8}%)`:'none';
 lms.dataset.rcSwitch=reveal.toFixed(4);lms.dataset.rcCenter=settle.toFixed(4);lms.dataset.rcFrame=(1-shell).toFixed(4);
}
function draw(){raf=0;if(!enabled||!root.classList.contains('kt-motion-ready')){reset();return;}const t=progress();lms.dataset.rcProgress=t.toFixed(4);if(t>0&&t<1){paint(t);}else{reset();}}
function schedule(){if(!raf)raf=requestAnimationFrame(draw);}
function setup(){reset();enabled=mq.matches;extra=enabled?Math.round(innerHeight*2.10):0;root.classList.toggle('rc-ready',enabled);root.style.setProperty('--rc-extra',extra+'px');schedule();}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',setup,{passive:true});addEventListener('pageshow',setup);mq.addEventListener?.('change',setup);document.fonts?.ready.then(()=>{metrics=null;schedule()});image.addEventListener('load',()=>{metrics=null;schedule()});setup();
})();

(()=>{'use strict';
const $=id=>document.getElementById(id),q=(s,el=document)=>el.querySelector(s),qa=(s,el=document)=>[...el.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},ease=(p,a,b)=>smooth((p-a)/(b-a)),lerp=(a,b,t)=>a+(b-a)*t;
const section=$('turn'),stage=q('.kt-stage',section),parent=section.parentElement,back=q('.kt-backdrop',section),scenes=qa('.kt-scene',section),folio=$('learning-studio'),screen=q('.folio-crisp-ui',folio),dark=q('.kt-tablet-black',folio),reflection=q('.device-reflection',folio),coverShade=q('.kt-cover-portal-shade',folio),coverFace=q('.folio-front',folio),lms=$('lms'),rm=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:1000px) and (min-height:660px)');
const head=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'))||56;
const finalScene=$('kt-finale'),finalTitle=q('.kt-title',finalScene),finalContent=q('.kt-content',finalScene),finalSupport=qa('.final-copy,.final-cta',finalScene),arStage=q('.ar-stage',lms),arModel=q('.ar-model',lms),wsScene=q('.ws-scene',lms),arIntro=q('.ar-intro',lms),arDir=q('.ar-directory',lms),wsPanels=qa('.ws-panel',lms);
let compressionMetrics=null,compressionActive=false;
let spans=[[.151,.293],[.293,.413],[.413,.533],[.533,.654],[.654,.842],[.809,.949]],portalMeasure=null,current=0,frame=0,driver=null,measure=null;
function show(el,a,interactive=false){a=clamp(a);el.style.opacity=String(a);el.style.visibility=a>.0005?'visible':'hidden';el.inert=!(interactive&&a>.98);el.classList.toggle('live',interactive&&a>.98);}
// Keep the original 1100-viewport-height kinetic timeline; add runway only after the final message.
function originalDistance(){return Math.max(1,section.offsetHeight-stage.offsetHeight-1.90*stage.offsetHeight);}
function progress(){return clamp(-section.getBoundingClientRect().top/originalDistance());}
function compressionTime(){const d=section.offsetHeight-stage.offsetHeight,start=.926*originalDistance();return clamp((-section.getBoundingClientRect().top-start)/Math.max(1,d-start));}
window.__ktCompressionOwnsLms=()=>!rm.matches&&document.documentElement.classList.contains('kt-motion-ready')&&compressionTime()>0&&compressionTime()<1;
function quadRect(cx,cy,w,h){return [[cx-w/2,cy-h/2],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx-w/2,cy+h/2]];}
function mixQuad(a,b,t){return a.map((v,i)=>[lerp(v[0],b[i][0],t),lerp(v[1],b[i][1],t)]);}
function homography(pts,W,H){const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=pts,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,det=dx1*dy2-dx2*dy1;let g=0,h=0;if(Math.abs(det)>1e-8){g=(dx3*dy2-dx2*dy3)/det;h=(dx1*dy3-dx3*dy1)/det;}const a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,f=y3-y0+h*y3;return `matrix3d(${a/W},${d/W},0,${g/W},${b/H},${f/H},0,${h/H},0,0,1,0,${x0},${y0},0,1)`;}
function resetCompression(){
 compressionMetrics=null;compressionActive=false;parent.classList.remove('kt-compression-active');
 for(const prop of ['transform','transform-origin','mask-image','--panel-radius','--panel-border'])finalScene.style.removeProperty(prop);
 finalTitle.style.removeProperty('opacity');finalSupport.forEach(el=>{el.style.removeProperty('opacity');el.style.removeProperty('transform');});arStage.style.removeProperty('--compression-bg');
 for(const el of [arModel,arIntro,arDir,wsScene,...wsPanels]){el.style.removeProperty('transform');el.style.removeProperty('opacity');}
}
function measureCompression(){
 finalScene.style.transform='none';finalScene.style.transformOrigin='0 0';finalTitle.style.transform='none';arModel.style.transform='none';wsScene.style.setProperty('--entry',desktop.matches?'10px':'0px');
 // The original workstation background is a 1536 x 1024 image, centered/contained.
 // Use the same four display corners measured in the approved V2 prototype.
 const b=finalScene.getBoundingClientRect(),t=finalTitle.getBoundingClientRect(),r=wsScene.getBoundingClientRect(),m=arModel.getBoundingClientRect(),W=b.width,H=b.height;
 const iw=Math.min(r.width,r.height*1.5),ih=iw/1.5,ix=r.left-b.left+(r.width-iw)/2,iy=r.top-b.top+(r.height-ih)/2;
 const pts=[[.181,.165],[.835,.083],[.812,.713],[.144,.702]].map(([x,y])=>[ix+x*iw,iy+y*ih]);
 const cx=pts.reduce((a,v)=>a+v[0],0)/4,cy=pts.reduce((a,v)=>a+v[1],0)/4,sw=Math.max(...pts.map(v=>v[0]))-Math.min(...pts.map(v=>v[0])),sh=Math.max(...pts.map(v=>v[1]))-Math.min(...pts.map(v=>v[1]));
 const ratio=sw/Math.max(1,sh),targetW=Math.min(W*(W<761?.71:.35),H*.39*ratio,sw*.94),targetH=targetW/ratio;
 return {W,H,tx:t.left-b.left+t.width/2,ty:t.top-b.top+t.height/2,cx,cy,sw,sh,pts,mx:m.left-b.left,my:m.top-b.top,sc:targetW/Math.max(1,sw),targetW,targetH};
}
function renderCompression(t){
 if(!compressionActive){compressionActive=true;parent.classList.add('kt-compression-active');}
 if(!compressionMetrics)compressionMetrics=measureCompression();const m=compressionMetrics,W=m.W,H=m.H;
 if(W<1||H<1)return;
 const shrink=ease(t,.085,.405),turn=ease(t,.39,.535),screenReveal=ease(t,.595,.775),settle=ease(t,.64,.945),copy=ease(t,.055,.205),enter=ease(t,.715,.96),cardEntry=ease(t,.875,.99),mon=ease(t,.515,.635);
 const sc=lerp(m.sc,1,settle),dx=(W/2-m.mx-(m.cx-m.mx)*m.sc)*(1-settle),dy=(H/2-m.my-(m.cy-m.my)*m.sc)*(1-settle);
 const screenQuad=m.pts.map(([x,y])=>[m.mx+dx+(x-m.mx)*sc,m.my+dy+(y-m.my)*sc]);
 const small=quadRect(W/2,H/2,m.targetW,m.targetH),initial=quadRect(W/2,H/2,W,H),target=mixQuad(mixQuad(initial,small,shrink),screenQuad,turn);
 const ww=(Math.hypot(target[1][0]-target[0][0],target[1][1]-target[0][1])+Math.hypot(target[2][0]-target[3][0],target[2][1]-target[3][1]))/2,hh=(Math.hypot(target[3][0]-target[0][0],target[3][1]-target[0][1])+Math.hypot(target[2][0]-target[1][0],target[2][1]-target[1][1]))/2;
 // One live finale surface, transformed directly onto the real monitor; no cloned workstation.
 show(finalScene,screenReveal>=.9999?0:1,t<.055);finalScene.style.clipPath='none';finalScene.classList.remove('portal-active');finalScene.style.transformOrigin='0 0';finalScene.style.transform=homography(target,W,H);
 const edge=screenReveal*108;finalScene.style.maskImage=screenReveal>0&&screenReveal<1?`linear-gradient(to bottom,transparent ${edge-8}%,#000 ${edge}%)`:'none';
 finalScene.style.setProperty('--panel-radius',`${10*shrink*(1-turn)}px`);finalScene.style.setProperty('--panel-border',String(.48*ease(t,.20,.40)*(1-turn)));
 finalSupport.forEach(x=>{x.style.opacity=String(1-copy);x.style.transform=`translate3d(0,${-12*copy}px,0)`;});
 const a=ease(t,.08,.34),sy=(ww/W)/Math.max(.001,hh/H);finalTitle.style.transformOrigin='center';finalTitle.style.transform=`translate3d(${(W/2-m.tx)*a}px,${(H/2-m.ty)*a}px,0) scaleY(${sy})`;finalTitle.style.opacity='1';qa('.kt-letter',finalScene).forEach(x=>x.style.transform='none');
 lms.style.opacity='1';lms.style.pointerEvents='none';lms.inert=true;
 arModel.style.opacity=String(mon);arModel.style.transform=`translate3d(${dx}px,${dy}px,0) scale(${sc})`;
 // The native controller resumes at its exact original starting state on desktop.
 wsScene.style.opacity=String(desktop.matches?lerp(1,.72,ease(t,.95,1)):1);
 arStage.style.setProperty('--compression-bg',String(ease(t,.645,.945)));
 arIntro.style.opacity=String(enter);arIntro.style.transform=`translate3d(0,${17*(1-enter)}px,0)`;
 const dir=ease(t,.82,.985);arDir.style.opacity=String(dir);arDir.style.transform=`translate3d(0,${12*(1-dir)}px,0)`;
 wsPanels.forEach(el=>{el.style.setProperty('--merge',String(desktop.matches?1-cardEntry:1));el.style.opacity=String(cardEntry);});
 // Direct reverse jumps from a later reconstruction state must also restore the initial directory.
 const groups=qa('.ar-group',lms),nativeFinale=q('.ar-finale',lms);
 groups.forEach((el,i)=>{const v=desktop.matches?(i===0?1:0):1;el.style.opacity=String(v);el.style.visibility=v?'visible':'hidden';el.style.transform=desktop.matches?`translateY(${i*13}px)`:'none';el.inert=!v;});
 if(desktop.matches){nativeFinale.style.opacity='0';nativeFinale.style.visibility='hidden';nativeFinale.inert=true;nativeFinale.style.pointerEvents='none';}else{nativeFinale.style.opacity='1';nativeFinale.style.visibility='visible';}
 
 back.style.opacity=String(1-ease(t,.10,.39));section.dataset.compressionProgress=t.toFixed(4);
}
function resetFolio(v){v.style.removeProperty('transform');v.style.removeProperty('transform-origin');v.style.removeProperty('opacity');coverShade.style.opacity='0';v.classList.remove('kt-portal-travel');dark.style.opacity='0';reflection.style.removeProperty('opacity');measure=null;}
// The V4 controller calls this after applying its original book pose. Only animate after that pose is complete.
window.__ktFolioHandoff=({section:guide,stage:gs,visual,copy,book,cover,small,objectScale,dx,shift,guideP,q:fp})=>{
 const r=section.getBoundingClientRect(),p=progress();
 if(rm.matches||!document.documentElement.classList.contains('kt-motion-ready')||r.top>0||p>.19||fp<.999){if(visual.classList.contains('kt-portal-travel'))resetFolio(visual);delete guide.dataset.portalProgress;delete guide.dataset.closureAngle;return;}
 // Option 04 V3/B: fixed-spine closure, then a camera approach to the leather cover.
 // Map the approved standalone handoff onto the existing intro interval; all later scenes keep their timing.
 const t=clamp(p/.204);
 const pose=(yaw,pitch,roll,opening=164)=>{book.style.transform=`translate3d(${dx}px,-5px,0) rotateY(${yaw}deg) rotateX(${pitch}deg) rotateZ(${roll}deg) scale(${objectScale})`;cover.style.transform=`translateZ(9px) rotateY(${-opening}deg)`;};
 if(!measure||measure.w!==gs.clientWidth||measure.h!==gs.clientHeight||measure.vw!==visual.clientWidth||measure.vh!==visual.clientHeight){
  visual.style.transform='none';visual.style.transformOrigin='center';pose(0,0,0,0);
  const sr=gs.getBoundingClientRect(),vr=visual.getBoundingClientRect(),a=coverFace.getBoundingClientRect(),cx=a.left+a.width/2,cy=a.top+a.height/2;
  measure={w:gs.clientWidth,h:gs.clientHeight,vw:visual.clientWidth,vh:visual.clientHeight,ox:cx-vr.left,oy:cy-vr.top,tx:sr.left+sr.width/2-cx,ty:sr.top+sr.height/2-cy,zoom:Math.max(sr.width/Math.max(1,a.width-12),sr.height/Math.max(1,a.height-12))*1.16};
 }
 const m=measure,fold=ease(t,.12,.42),center=ease(t,.12,.44),align=ease(t,.31,.49),travel=ease(t,.46,.79),dim=ease(t,.59,.80),depart=ease(t,.77,.85),lean=Math.sin(Math.PI*fold),zoom=Math.pow(m.zoom,travel);
 pose(lerp(small?-3:-7,0,align)-6*lean,lerp(small?4:9,0,align)+3*lean,lerp(-1.5,0,align),lerp(164,0,fold));
 visual.classList.add('kt-portal-travel');visual.style.transformOrigin=`${m.ox}px ${m.oy}px`;visual.style.transform=`translate3d(${m.tx*center}px,${m.ty*center}px,0) scale(${zoom})`;visual.style.opacity=String(1-depart);
 const out=ease(t,.08,.26);copy.style.opacity=String(1-out);copy.style.transform=`translateY(${-out*18}px)`;coverShade.style.opacity=String(dim);dark.style.opacity='0';reflection.style.opacity='.75';guide.dataset.portalProgress=p.toFixed(4);guide.dataset.closureAngle=(164*(1-fold)).toFixed(3);

};
function fitScenes(){const W=stage.clientWidth||innerWidth,H=rm.matches?Math.min(innerHeight,800):Math.max(1,stage.clientHeight-head());scenes.forEach(el=>{const title=q('.kt-title',el),lines=qa('.kt-line',el),content=q('.kt-content',el),outline=q('.outline-word',el),kind=el.dataset.kind;title.style.transform='none';title.style.transformOrigin='center';content.style.transform='none';qa('.kt-letter',el).forEach(c=>c.style.transform='none');let base=kind==='short'?Math.min(W*.28,H*.42,340):kind==='final'?Math.min(W*.113,H*.176,150):kind==='intro'?Math.min(W*.135,H*.214,190):Math.min(W*.145,H*.235,215);for(let k=0;k<4;k++){lines.forEach(l=>l.style.fontSize=base*(+l.dataset.ratio||1)+'px');let widest=Math.max(1,...lines.map(l=>l.offsetWidth));let maxHeight=H*(kind==='final'?.92:.90);let ratio=Math.min(1,W*.91/widest,maxHeight/Math.max(1,content.scrollHeight));if(ratio>.995)break;base*=ratio*.985;}
if(outline){outline.style.transform='none';let os=Math.min(W*.28,H*.64,440);outline.style.fontSize=os+'px';if(outline.offsetWidth>W*.91)outline.style.fontSize=os*W*.91/outline.offsetWidth+'px';}});const y=$('kt-yours'),title=q('.kt-title',y),o=q('[data-portal-letter]',y),sr=y.getBoundingClientRect(),tr=title.getBoundingClientRect(),r=o.getBoundingClientRect();let cx=r.left+r.width*.5,cy=r.top+r.height*.56;portalMeasure={ox:cx-tr.left,oy:cy-tr.top,tx:sr.left+sr.width/2-cx,ty:sr.top+sr.height/2-cy,cx:cx-sr.left,cy:cy-sr.top,rw:r.width*.19,rh:r.height*.225};}

function letters(el,enter,exit){const chars=qa('.kt-letter',el),n=Math.max(1,chars.length-1);chars.forEach((c,i)=>{let start=.24*i/n,ep=smooth((enter-start)/.76),leave=smooth((exit-.16*i/n)/.84);c.style.transform=`translate3d(0,${(1-ep)*112-leave*118}%,0)`;});}
function renderScene(el,p,i){const [a,b]=spans[i];if(p<a-.004||p>b+.004){show(el,0);return;}const isY=i===4,isFinal=i===5,enter=clamp((p-a)/.037),exit=isY||isFinal?0:clamp((p-(b-.026))/.026),title=q('.kt-title',el),outline=q('.outline-word',el),paragraphs=qa('.kt-copy,.final-cta',el);const rise=ease(p,a+.011,a+.054),fall=isFinal?0:ease(p,b-.031,b-.004);let opacity=ease(p,a,a+.010)*(1-ease(p,b-.013,b));if(isY)opacity=ease(p,a,a+.010)*(1-ease(p,.826,.842));if(isFinal)opacity=ease(p,a,a+.008);show(el,opacity,true);letters(el,enter,exit);if(outline){outline.style.opacity=String(.24*ease(p,a+.003,a+.045)*(1-(isY?ease(p,.781,.827):fall)));const time=clamp((p-a)/(b-a));outline.style.transform=`translate3d(${lerp(-2,2,time)}%,${lerp(-13,-4,time)}%,0) scale(${lerp(.98,1.065,time)})`;}paragraphs.forEach((t,j)=>{const ra=ease(p,a+.024+j*.004,a+.057+j*.004),fa=isY?ease(p,.78,.805):fall;t.style.opacity=String(ra*(1-fa));t.style.transform=`translate3d(0,${(1-ra)*16-fa*13}px,0)`;});title.style.transform='none';title.style.transformOrigin='center';if(isY&&portalMeasure){const m=portalMeasure,zoomT=ease(p,.777,.833),focus=ease(p,.777,.822);title.style.transformOrigin=`${m.ox}px ${m.oy}px`;title.style.transform=`translate3d(${m.tx*focus}px,${m.ty*focus}px,0) scale(${Math.pow(12,zoomT)})`;}
if(isFinal&&portalMeasure){const open=ease(p,.809,.847),m=portalMeasure,focus=ease(p,.777,.822),cx=lerp(m.cx,stage.clientWidth/2,focus),cy=lerp(m.cy,(stage.clientHeight-head())/2,focus),r=Math.hypot(stage.clientWidth,stage.clientHeight-head())*1.08;el.classList.toggle('portal-active',p>=.809&&p<.852);if(p<.847){let rx=lerp(Math.max(0,m.rw*4)*ease(p,.809,.820),r,open),ry=lerp(Math.max(0,m.rh*4)*ease(p,.809,.820),r,open);el.style.clipPath=`ellipse(${rx}px ${ry}px at ${cx}px ${cy}px)`;}else el.style.clipPath='none';}}

function render(){frame=0;if(rm.matches)return;const p=progress(),r=section.getBoundingClientRect(),t=compressionTime();current=p;
 if(compressionActive&&(t<=0||t>=1))resetCompression();
 back.style.opacity=String(t>=1?0:ease(p,.145,.173));parent.classList.toggle('kt-portal-open',p<.173);
 if(r.top>0){scenes.forEach(s=>show(s,0));}else if(t>0&&t<1){scenes.forEach((s,i)=>i===5?renderScene(s,.926,i):show(s,0));renderCompression(t);}else{scenes.forEach((s,i)=>t>=1?show(s,0):renderScene(s,p,i));}
 if(t<=0||t>=1){const v=t>=1?1:0;lms.style.opacity=String(v);lms.style.pointerEvents=v?'':'none';lms.inert=!v;section.dataset.compressionProgress=t.toFixed(4);}
 section.dataset.kineticProgress=p.toFixed(4);
}
function schedule(){if(!frame)frame=requestAnimationFrame(render)}
function fit(){measure=null;compressionMetrics=null;fitScenes();render();}
function setup(){const on=!rm.matches;document.documentElement.classList.toggle('kt-motion-ready',on);parent.classList.toggle('kt-continuity',on);spans[5][1]=desktop.matches?.949:1.004;
 if(driver){driver.kill();driver=null;}
 if(!on){if(compressionActive)resetCompression();scenes.forEach(el=>{show(el,1,true);el.style.clipPath='none';el.classList.remove('portal-active');qa('.kt-letter,.kt-title,.kt-copy,.final-cta',el).forEach(t=>{t.style.transform='none';t.style.opacity='1'});});lms.style.removeProperty('opacity');lms.style.removeProperty('pointer-events');lms.inert=false;resetFolio(q('.lg-visual',folio));}
 fit();if(on&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);driver=ScrollTrigger.create({trigger:section,start:'top top',end:'bottom bottom',scrub:true,onUpdate:schedule,onRefresh:schedule});}
 dispatchEvent(new Event('resize'));
}
// No extra smoothing instance: use existing scroll, GSAP ticker and ScrollTrigger if available.
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{measure=null;spans[5][1]=desktop.matches?.949:1.004;fit();},{passive:true});addEventListener('pageshow',schedule);rm.addEventListener?.('change',setup);desktop.addEventListener?.('change',()=>{spans[5][1]=desktop.matches?.949:1.004;fit()});setup();document.fonts?.ready.then(()=>{fit();window.ScrollTrigger?.refresh()});
})();

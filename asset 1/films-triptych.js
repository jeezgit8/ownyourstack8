/* Standalone cinematic screening chapter; surrounding section timelines stay unchanged. */
(()=>{'use strict';
const s=document.getElementById('films');if(!s)return;
const stage=s.querySelector('.oys-films-stage'),inner=s.querySelector('.oys-films-inner'),eyebrow=s.querySelector('.oys-films-eyebrow'),lines=[...s.querySelectorAll('.oys-films-title-line')],cards=[...s.querySelectorAll('.oys-film')],videos=[...s.querySelectorAll('video')],mq=matchMedia('(prefers-reduced-motion: reduce)');let raf=0,pinned=false;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{const t=clamp(x);return t*t*(3-2*t);},ramp=(p,a,b)=>ease((p-a)/(b-a));
function measure(){
  const bar=document.querySelector('header.top'),top=bar?bar.getBoundingClientRect().height:56,view=Math.max(1,innerHeight-top);
  s.classList.remove('films-pinned');s.style.setProperty('--films-top',`${top}px`);s.style.setProperty('--films-view',`${view}px`);
  const fits=stage.getBoundingClientRect().height<=view+2;
  pinned=!mq.matches&&innerWidth>=901&&view>=450&&fits;
  s.style.setProperty('--films-runway',`${pinned?Math.round(view*2.65):0}px`);
  s.classList.toggle('films-pinned',pinned);schedule();
}
function set(el,v,d){el.style.setProperty('--film-opacity',v.toFixed(4));el.style.setProperty('--film-y',`${((1-v)*d).toFixed(2)}px`);}
function draw(){
  raf=0;const top=parseFloat(getComputedStyle(s).getPropertyValue('--films-top'))||56,rect=s.getBoundingClientRect(),view=Math.max(1,innerHeight-top);
  // The title and screens arrive during entry, then hold as a complete screening composition.
  const p=clamp((innerHeight-rect.top)/Math.max(1,view*(pinned?3.60:.85))),reduced=mq.matches;
  s.classList.toggle('films-motion',!reduced);
  set(eyebrow,reduced?1:ramp(p,.01,.27),15);
  lines.forEach((el,i)=>{const v=reduced?1:ramp(p,.06+i*.075,.55+i*.075);el.style.setProperty('--film-opacity',v.toFixed(4));el.style.setProperty('--film-title-y',`${((1-v)*105).toFixed(2)}%`);});
  cards.forEach((el,i)=>{const a=.40+i*.19,b=a+.19;const t=clamp((p-a)/(b-a)),motion=t*t*t*(t*(t*6-15)+10);const v=reduced?1:ramp(p,a,a+.045);set(el,v,0);const distance=pinned?Math.max(0,innerWidth-el.offsetLeft+24):Math.min(innerWidth,180);el.style.setProperty('--film-x',reduced?'0px':`${(1-motion)*distance}px`);const caption=el.querySelector('.oys-film-caption');if(caption)caption.style.opacity=reduced?1:ramp(p,b-.065,b);});
}
function schedule(){if(!raf)raf=requestAnimationFrame(draw);}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',measure,{passive:true});mq.addEventListener?.('change',measure);document.fonts?.ready.then(measure);measure();
// Native video controls and original CDN assets. Only one soundtrack plays at a time.
videos.forEach(v=>{const player=v.closest('.oys-film-player'),button=player.querySelector('.oys-film-play'),error=player.querySelector('.oys-film-error');button.hidden=false;v.controls=false;button.addEventListener('click',()=>{v.controls=true;button.hidden=true;v.play().catch(()=>{v.controls=true;if(v.error)error.hidden=false;});});v.addEventListener('play',()=>{videos.forEach(other=>{if(other!==v)other.pause();});button.hidden=true;v.controls=true;});v.addEventListener('error',()=>{button.hidden=true;error.hidden=false;});});
})();

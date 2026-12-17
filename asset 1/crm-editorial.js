(()=>{'use strict';const s=document.querySelector('#crm.crm-editorial');if(!s)return;
const q=x=>s.querySelector(x),inner=q('.crm-editorial-inner'),a=q('.crm-phase-done'),b=q('.crm-phase-rebuild');
const mq=matchMedia('(min-width:1000px) and (min-height:760px) and (prefers-reduced-motion:no-preference)');const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},span=(p,a,b)=>ease((p-a)/(b-a));let raf=0;
function paint(el,v,y){el.style.opacity=String(v);el.style.transform=`translateY(${y}px)`;el.style.visibility=v===0?'hidden':'visible';el.inert=v===0;}
function reset(el){el.style.opacity='';el.style.transform='';el.style.visibility='';el.inert=false;}
function draw(){raf=0;s.classList.toggle('crm-swap-active',mq.matches);if(!mq.matches){[a,b].forEach(reset);return;}
const h=Math.max(a.offsetHeight,b.offsetHeight);s.style.setProperty('--crm-stage-height',`${h}px`);
const top=parseFloat(getComputedStyle(inner).top)||0;const cs=getComputedStyle(s);const pt=parseFloat(cs.paddingTop)||0,pb=parseFloat(cs.paddingBottom)||0;const p=clamp((top-s.getBoundingClientRect().top-pt)/Math.max(1,s.offsetHeight-inner.offsetHeight-pt-pb));
const out=1-span(p,.30,.49),incoming=span(p,.51,.72);paint(a,out,-8*(1-out));paint(b,incoming,8*(1-incoming));
}
function schedule(){if(!raf)raf=requestAnimationFrame(draw)}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});mq.addEventListener?.('change',schedule);document.fonts?.ready.then(schedule);schedule();})();

(()=>{'use strict';
const s=document.querySelector('#get.ownership-get');if(!s)return;
const stage=s.querySelector('.ob-stage'),comp=s.querySelector('.ob-composition'),photo=s.querySelector('.ob-photo'),svg=s.querySelector('.ob-links'),cta=s.querySelector('.sec-cta'),calls=[...s.querySelectorAll('.ob-callout')],parts=[...s.querySelectorAll('.ob-part')];
const mq=matchMedia('(prefers-reduced-motion: reduce)'),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{let t=clamp(x);return t*t*(3-2*t)},ramp=(p,a,b)=>ease((p-a)/(b-a));
const anchors=[[.285,.625],[.465,.62],[.487,.80],[.70,.63],[.70,.30]],starts=[.10,.25,.40,.55,.70];
const ns='http://www.w3.org/2000/svg';const links=anchors.map(()=>{let g=document.createElementNS(ns,'g'),path=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');path.setAttribute('pathLength','1');dot.setAttribute('r','4');g.append(path,dot);svg.append(g);return {g,path,dot}});
let raf=0,pinned=false;
function measure(){
 s.classList.remove('ob-pinned');const header=document.querySelector('header.top'),top=header?header.getBoundingClientRect().height:64;const available=innerHeight-top;
 s.style.setProperty('--ob-height',available+'px');s.style.setProperty('--head',top+'px');
 pinned=!mq.matches&&innerWidth>=1150&&available>=stage.scrollHeight+2;
 s.classList.toggle('ob-pinned',pinned);schedule();
}
function draw(){raf=0;const sr=s.getBoundingClientRect(),st=stage.getBoundingClientRect();const style=getComputedStyle(s),padTop=parseFloat(style.paddingTop)||0,padBottom=parseFloat(style.paddingBottom)||0;const progress=pinned?clamp((parseFloat(style.getPropertyValue('--head'))-sr.top-padTop)/Math.max(1,s.offsetHeight-stage.offsetHeight-padTop-padBottom)):1;
 const p=pinned?clamp(progress/.68):1;
 const pr=photo.getBoundingClientRect(); const cr=comp.getBoundingClientRect();
 // A small product settling movement is linked directly to scroll, not a timed transition.
 photo.style.transform=pinned?`translateY(${(1-ramp(p,0,.10))*10}px) scale(${.975+.025*ramp(p,0,.10)})`:'none';
 const actual=photo.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${cr.width} ${cr.height}`);
 calls.forEach((el,i)=>{let v=pinned?ramp(p,starts[i],starts[i]+.085):1;el.style.opacity=v;el.style.transform=pinned?`translateY(${(1-v)*10}px)`:'none';const r=el.getBoundingClientRect();let x=actual.left-cr.left+actual.width*anchors[i][0],y=actual.top-cr.top+actual.height*anchors[i][1];let ex=i===4?r.left-cr.left+r.width/2:(i%2===0?r.right-cr.left+8:r.left-cr.left-8),ey=i===4?r.top-cr.top-8:r.top-cr.top+20;let mid=i===4?y+(ey-y)*.65:ex+(x-ex)*.35;const L=links[i];L.path.setAttribute('d',i===4?`M${x} ${y} L${x} ${mid} L${ex} ${ey}`:`M${x} ${y} L${mid} ${ey} L${ex} ${ey}`);L.path.style.strokeDasharray='1';L.path.style.strokeDashoffset=1-v;L.dot.setAttribute('cx',x);L.dot.setAttribute('cy',y);L.g.style.opacity=v;});
 const movement={key:[.10,.16,.20,.24],modules:[.25,.31,.35,.39],drive:[.55,.61,.65,.69],papers:[.70,.76,.80,.85]};
 parts.forEach(el=>{const k=el.dataset.obPart,[a,b,c,d]=movement[k],v=pinned?ramp(p,a,b)*(1-ramp(p,c,d)):0;const patch=el.querySelector('.ob-patch'),piece=el.querySelector('.ob-piece');patch.style.opacity=v>0.002?Math.min(1,v*6):0;piece.style.opacity=v>0.002?(k==='papers'?Math.min(1,v*6):Math.min(1,v*6)):0;piece.style.transform=k==='papers'?`translate(${v*40}%,${-v*45}%)`:`translateY(${-v*20}%)`;});
 const lock=s.querySelector('.ob-lock');if(lock)lock.style.opacity=pinned?.85*ramp(p,.40,.46)*(1-ramp(p,.49,.55)):0;
 const end=pinned?ramp(p,.86,.96):1;cta.style.opacity=end;cta.style.transform=pinned?`translateY(${(1-end)*10}px)`:'none';cta.style.pointerEvents=end>.95?'':'none';cta.inert=end<.95;
 const exit=pinned?progress:0;
 const heading=s.querySelector('#get-h');
 calls.forEach((el,i)=>{const fade=1-ramp(exit,.70+i*.012,.725+i*.012);el.style.opacity=Number(el.style.opacity)*fade;links[i].g.style.opacity=Number(links[i].g.style.opacity)*fade;});
 const ctaFade=1-ramp(exit,.765,.795);cta.style.opacity=end*ctaFade;cta.inert=end*ctaFade<.95;cta.style.pointerEvents=cta.inert?'none':'';
 heading.style.opacity=1-ramp(exit,.795,.825);
 const sweep=ramp(exit,.85,.98), edge=-16+132*sweep;
 const mask=sweep<=0?'none':`linear-gradient(to right, transparent ${edge-16}%, #000 ${edge}%)`;
 photo.style.maskImage=mask;photo.style.webkitMaskImage=mask;
 photo.style.visibility=sweep>=1?'hidden':'visible';
 
}
function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',measure,{passive:true});mq.addEventListener?.('change',measure);s.addEventListener('focusin',()=>{if(cta.contains(document.activeElement)){cta.style.opacity='1';cta.style.pointerEvents='';}});window.addEventListener('load',measure,{once:true});document.fonts?.ready.then(measure);measure();
})();

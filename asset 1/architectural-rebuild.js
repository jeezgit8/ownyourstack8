(()=>{'use strict';const s=document.querySelector('#lms.architectural-rebuild');if(!s)return;
const q=x=>s.querySelector(x),all=x=>[...s.querySelectorAll(x)],journey=q('.ar-journey'),stage=q('.ar-stage'),intro=q('.ar-intro'),model=q('.ar-model'),directory=q('.ar-directory'),finale=q('.ar-finale'),groups=all('.ar-group'),modules=all('.ws-panel'),index=q('.ar-index span'),bar=q('.ar-progress i');
const mq=matchMedia('(min-width:1000px) and (min-height:660px) and (prefers-reduced-motion:no-preference)');const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};let raf=0;
// Workstation: reversible interface reconstruction, driven by the existing scroll progress.
const scene=q('.ws-scene'),cards=all('.ws-grid .ws-ui');
function exchange(p){const entry=ease(p/.10);scene.style.opacity=String(.72+.28*entry);scene.style.setProperty('--entry',`${(1-entry)*10}px`);modules.forEach((el,i)=>{const start=.10+i*.15;const a=ease((p-start)/.24);el.style.setProperty('--merge',a);el.style.opacity='1';if(cards[i])cards[i].style.opacity='0';});}
function render(p){p=clamp(p);const phase=clamp(p*1.30);const end=ease((phase-.82)/.12);const t=clamp((phase-.03)/.65)*3;const pos=Math.min(3,t);groups.forEach((el,i)=>{const f=1-ease(Math.abs(pos-i)/.68);el.style.opacity=f;el.style.transform=`translateY(${(i-pos)*13}px)`;el.style.visibility=f>.003?'visible':'hidden';el.inert=f<.03;});index.textContent=String(Math.round(pos)+1).padStart(2,'0');exchange(phase);intro.style.opacity=1;intro.style.transform="none";directory.style.opacity=1-ease(end/.48);directory.style.inert=end>.01;model.style.opacity=1;model.style.transform="none";finale.style.opacity=ease((end-.52)/.48);finale.style.transform=`translateY(${(1-end)*12}px)`;finale.style.visibility=end>0?'visible':'hidden';finale.inert=end<.8;finale.style.pointerEvents=end<.8?'none':'auto';bar.style.transform=`scaleX(${p})`;s.dataset.rebuildProgress=p.toFixed(4);}
function draw(){raf=0;const enabled=mq.matches;s.classList.toggle('ar-motion',enabled);
// The incoming monitor has one owner during the compression runway. Resume the original exchange at progress zero.
if(window.__ktCompressionOwnsLms?.())return;
if(!enabled){[intro,model,directory,finale,...groups].forEach(el=>{el.style.opacity='';el.style.transform='';el.style.visibility='';el.style.pointerEvents='';el.inert=false;});exchange(1);return;}
const top=parseFloat(getComputedStyle(stage).top)||0,r=journey.getBoundingClientRect(),turn=document.getElementById('turn'),ktStage=turn?.querySelector('.kt-stage');let y=top-r.top,dist=r.height-stage.offsetHeight;
if(document.documentElement.classList.contains('kt-motion-ready')&&ktStage){const end=turn.getBoundingClientRect().bottom-ktStage.offsetHeight;const hold=y+end;dist-=hold;y=-end;}
dist-=window.__rcRunwayLength?.()||0;
render(y/Math.max(1,dist));}
function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('pageshow',schedule);mq.addEventListener?.('change',schedule);schedule();})();

/* Approved V4 folio. All transforms derive from the same reversible scroll state.
   Preserve the existing receipt controller and eight paper tears; share only its final runway. */
(()=>{'use strict';
const section=document.getElementById('learning-studio'),receipt=document.getElementById('tear');
if(!section||!receipt?.classList.contains('receipt-3d'))return;
const stage=section.querySelector('.lg-stage'),outgoing=receipt.querySelector('.receipt-stage'),receiptVisual=receipt.querySelector('.receipt-visual'),receiptCopy=receipt.querySelector('.receipt-copy'),visual=section.querySelector('.lg-visual'),copy=section.querySelector('.lg-copy'),gs=section.querySelector('.guide-scene'),dg=section.querySelector('#lg-folio-object'),cover=section.querySelector('#lg-folio-cover'),edge=section.querySelector('.edge'),question=section.querySelector('#lg-folio-question'),steps=[...section.querySelectorAll('.inner-step')];
const mq=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(x,a,b)=>clamp((x-a)/(b-a)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
let raf=0;
function reveal(el,a,transform=''){if(!el)return;el.style.opacity=String(a);el.style.visibility=a>.001?'visible':'hidden';if(transform)el.style.transform=transform;}
function layout(){
 if(mq.matches){for(const k of ['left','top','width','height','right','bottom'])visual.style.removeProperty(k);return;}
 // A shared, measured image plane ensures the ledger and the new folio pivot in precisely the same location.
 const a=outgoing.getBoundingClientRect(),b=receiptVisual.getBoundingClientRect();
 if(b.width&&b.height){visual.style.left=`${b.left-a.left}px`;visual.style.top=`${b.top-a.top}px`;visual.style.width=`${b.width}px`;visual.style.height=`${b.height}px`;visual.style.right='auto';visual.style.bottom='auto';}
}
function render(){raf=0;
 const reduced=mq.matches,r=section.getBoundingClientRect(),h=outgoing.offsetHeight||innerHeight,runway=h*1.20;
 const t=reduced?1:clamp(1-r.top/runway),active=!reduced&&r.top>0&&r.top<runway,waiting=!reduced&&r.top>=runway;
 section.classList.toggle('lg-exchange-active',active);section.classList.toggle('lg-exchange-waiting',waiting);
 section.style.setProperty('--exchange-align',active?`${-r.top}px`:'0px');
 outgoing.classList.toggle('receipt-exchange-active',active);
 const p=reduced?1:clamp(-r.top/Math.max(1,section.offsetHeight-stage.offsetHeight-(document.documentElement.classList.contains('kt-motion-ready')?stage.offsetHeight*2.10:0)));
 const q=reduced?1:waiting?0:r.top>0?.45+.23*t:.68+.32*p;
 const turn=ease(seg(q,.51,.68)),first=turn<.5,ledgerYaw=turn*180,deviceYaw=turn*180-180,out=ease(seg(q,.51,.595)),inCopy=ease(seg(q,.61,.73)),guideP=ease(seg(q,.68,.78));
 const scale=lerp(1,.83,ease(seg(turn,0,.5)));
 outgoing.style.setProperty('--exchange-out',String(out));
 // Keep all existing geometry, paper textures and the original receipt copy intact.
 if(!reduced){const ledgerTransform=`rotateY(${ledgerYaw}deg) scale(${scale})`;reveal(receipt.querySelector('#receipt-scene'),first?1:0,ledgerTransform);reveal(receipt.querySelector('#receipt-fallback'),first?1:0,ledgerTransform);reveal(receiptCopy,1-out,`translateY(${-out*22}px)`);}
 else{for(const el of [receipt.querySelector('#receipt-scene'),receipt.querySelector('#receipt-fallback'),receiptCopy])if(el){el.style.removeProperty('opacity');el.style.removeProperty('visibility');el.style.removeProperty('transform');}}
 // Same single-pivot opening and expansion as the approved V4 standalone sample.
 layout();reveal(copy,inCopy,`translateY(${(1-inCopy)*24}px)`);reveal(gs,first?0:1);
 const vWidth=visual.clientWidth,small=vWidth<500,open=ease(seg(q,.685,.80)),shift=ease(seg(q,.71,.84));
 const pageWidth=Math.max(1,dg.offsetWidth),targetWidth=Math.min(vWidth*(small?.46:.435),visual.clientHeight*(small?.55:.49),small?250:390),expansion=Math.max(1,targetWidth/pageWidth),grow=ease(seg(q,.685,.83)),baseScale=lerp(.95,1,guideP)*lerp(1,expansion,grow);
 // Equalize the two silhouettes at the edge-on handoff, then return to the approved opening scale.
 const vh=Math.max(1,visual.clientHeight),aspect=Math.max(.01,vWidth/vh),cpu=window.__receipt3d!==true,ledgerH=.92+8*.71+.33,span=Math.max(ledgerH+(cpu?.92:1.15),(7.2+(small?(cpu?.56:.65):(cpu?2.15:2.45)))/aspect),edgeHeight=ledgerH/span*vh*.83,matchScale=clamp(edgeHeight/Math.max(1,dg.offsetHeight+16),.8,2.25);
 const objectScale=turn>=.5&&turn<1?lerp(matchScale,baseScale,ease(seg(turn,.5,1))):baseScale;
 const openedExtent=Math.max(0,-Math.cos(open*164*Math.PI/180)),dx=pageWidth*objectScale*.49*openedExtent,yaw=deviceYaw-(small?3:7)*guideP;
 dg.style.transform=`translate3d(${dx}px,${-5*shift}px,0) rotateY(${yaw}deg) rotateX(${lerp(0,small?4:9,guideP)}deg) rotateZ(${lerp(0,-1.5,guideP)}deg) scale(${objectScale})`;
 cover.style.transform=`translateZ(9px) rotateY(${-open*164}deg)`;
 edge.style.opacity=active?String(1-ease(Math.abs(turn-.5)/.055)):'0';edge.style.height=`${edgeHeight/vh*100}%`;edge.style.transform='translate(-50%,-50%) rotateZ(-1deg)';
 const ask=ease(seg(q,.78,.84));reveal(question,ask,`translateY(${(1-ask)*8}px)`);steps.forEach((el,i)=>{const a=ease(seg(q,.845+i*.035,.89+i*.035));reveal(el,a,`translateY(${(1-a)*7}px)`)});
 section.dataset.learningProgress=p.toFixed(4);section.dataset.exchangeProgress=t.toFixed(4);section.dataset.exchangePhase=reduced?'reduced':waiting?'waiting':active?'exchange':'complete';section.dataset.folioProgress=q.toFixed(4);section.dataset.folioOpen=open.toFixed(4);
 window.__ktFolioHandoff?.({section,stage,visual,copy,book:dg,cover,small,objectScale,dx,shift,guideP,q});
}
function schedule(){if(!raf)raf=requestAnimationFrame(render)}
section.classList.add('lg-folio-ready');addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('pageshow',schedule);mq.addEventListener?.('change',schedule);if(window.ResizeObserver)new ResizeObserver(schedule).observe(receiptVisual);document.fonts?.ready.then(schedule);schedule();
})();

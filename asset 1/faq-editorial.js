
/* Independent native scroll animator; the complete FAQ and photos are already in the document.
   If scripts cannot run, normal anchor links and scroll navigation still work. */
(function(){
 "use strict";
 var body=document.getElementById("human-faq"), journey=body.querySelector(".journey"),
     bar=document.querySelector("header.top"),
     scenes=Array.from(body.querySelectorAll(".scene")), active=-1, queued=false,
     motion=window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 540px), (max-width: 680px)"),
     count=scenes.length;
 if(count!==5)return;
 var views=scenes.map(function(el){return {scene:el,copy:el.querySelector(".copy"),portrait:el.querySelector(".portrait img")};});
 function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
 function smooth(x){return x*x*(3-2*x);}
 function range(){var rect=journey.getBoundingClientRect();return {start:rect.top+window.scrollY-(bar ? bar.offsetHeight : 0),distance:Math.max(1,journey.offsetHeight-body.querySelector(".viewport").offsetHeight)};}
 function clear(){
  body.classList.remove("enhanced");
  views.forEach(function(v){v.scene.classList.remove("is-current","is-hidden");v.scene.removeAttribute("aria-hidden");v.copy.style.removeProperty("opacity");v.copy.style.removeProperty("transform");v.portrait.style.removeProperty("opacity");v.portrait.style.removeProperty("transform");v.scene.removeAttribute("inert");});
  active=-1;
 }
 function draw(){
  queued=false;if(!body.classList.contains("enhanced"))return;
  try{
   var r=range(),raw=clamp((window.scrollY-r.start)/r.distance,0,1)*(count-1),
       i=Math.round(raw), offset=raw-i,
       blend=clamp((Math.abs(offset)-.30)/.20,0,1), depth=smooth(blend), sign=offset<0?-1:1;
   if(i!==active){
    views.forEach(function(v,j){
     var on=j===i;v.scene.classList.toggle("is-current",on);v.scene.classList.toggle("is-hidden",!on);
     v.scene.setAttribute("aria-hidden",String(!on));
     if(on){v.scene.removeAttribute("inert");}else{v.scene.setAttribute("inert","");}
    });
    active=i;
   }
   var v=views[i];
   /* Both portrait and text ease out and return in, never render a blank frame. */
   v.copy.style.opacity=String(1-.59*depth);
   v.copy.style.transform="translate3d(0,"+(-sign*12*depth).toFixed(2)+"px,0)";
   v.portrait.style.opacity=String(1-.57*depth);
   v.portrait.style.transform="translate3d("+(-sign*2*depth).toFixed(2)+"px,0,0) scale("+(1+.009*depth).toFixed(4)+")";
  }catch(err){clear();}
 }
 function schedule(){if(!queued){queued=true;window.requestAnimationFrame(draw);}}
 function enter(){
  clear();body.style.setProperty("--human-header",(bar ? bar.offsetHeight : 0)+"px");if(motion.matches)return;
  body.classList.add("enhanced");draw();
 }

 window.addEventListener("scroll",schedule,{passive:true});
 window.addEventListener("resize",schedule,{passive:true});
 if(motion.addEventListener)motion.addEventListener("change",enter);else if(motion.addListener)motion.addListener(enter);
 /* Initialize after HTML markup exists. No dependency on GSAP, fetch, external files, or images decoding. */
 try{enter();}catch(err){clear();}
})();

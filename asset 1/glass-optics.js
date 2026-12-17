(()=>{'use strict';
const panels=[['.ldi-receipt',[[.205,.105],[.795,.19],[.795,.795],[.205,.84]]],['.ldi-ledger',[[.205,.16],[.745,.085],[.745,.765],[.205,.765]]]];
function map(panel,points){const w=panel.clientWidth,h=panel.clientHeight;if(!w||!h)return;const el=panel.querySelector('.ldi-glass-surface');if(!el)return;
// Fit a true projective mapping from a unit rectangle to the photographed face.
const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=points.map(([x,y])=>[x*w,y*h]);const dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1;if(Math.abs(den)<1e-8)return;
const g=(dx3*dy2-dx2*dy3)/den,k=(dx1*dy3-dx3*dy1)/den;const a=x1-x0+g*x1,b=x3-x0+k*x3,d=y1-y0+g*y1,e=y3-y0+k*y3;
// Lay out text at the physical face size, not the full image size, before projecting.
const sw=Math.round((Math.hypot(x1-x0,y1-y0)+Math.hypot(x2-x3,y2-y3))/2),sh=Math.round((Math.hypot(x3-x0,y3-y0)+Math.hypot(x2-x1,y2-y1))/2);el.style.width=sw+'px';el.style.height=sh+'px';el.style.transform=`matrix3d(${a/sw},${d/sw},0,${g/sw},${b/sh},${e/sh},0,${k/sh},0,0,1,0,${x0},${y0},0,1)`;}
for(const [selector,points] of panels){const panel=document.querySelector('#tear '+selector);if(!panel)continue;const update=()=>map(panel,points);update();if('ResizeObserver'in window)new ResizeObserver(update).observe(panel);else addEventListener('resize',update);}
})();

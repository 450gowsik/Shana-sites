(() => {
 'use strict';
 const hero=document.getElementById('home'), scene=document.getElementById('atelier-visual'), art=document.getElementById('art-object'), btn=document.getElementById('atelier-motion');
 if(!hero||!scene||!art||!btn)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const smallScreen=matchMedia('(max-width:720px)');
 let paused=reduce.matches,tx=0,ty=0,x=0,y=0,raf=0,visible=true;
 function state(){hero.classList.toggle('motion-paused',paused);document.body.classList.toggle('motion-paused',paused);btn.textContent=paused?'Play motion':'Pause motion';btn.setAttribute('aria-label',paused?'Play animation':'Pause animation');btn.setAttribute('aria-pressed',String(paused));}
 function draw(){raf=0;if(paused||!visible)return;x+=(tx-x)*.065;y+=(ty-y)*.065;art.style.setProperty('--art-rx',x+'deg');art.style.setProperty('--art-ry',y+'deg');art.style.setProperty('--art-x',(y*1.9)+'px');art.style.setProperty('--art-y',(-x*1.4)+'px');if(Math.abs(tx-x)>.015||Math.abs(ty-y)>.015)raf=requestAnimationFrame(draw)}
 function start(){if(!raf&&!paused&&visible)raf=requestAnimationFrame(draw)}
 hero.addEventListener('pointermove',e=>{if(paused||smallScreen.matches||e.pointerType==='touch')return;let r=scene.getBoundingClientRect();tx=Math.max(-7,Math.min(7,-(e.clientY-r.top-r.height*.5)/r.height*13));ty=Math.max(-9,Math.min(9,(e.clientX-r.left-r.width*.5)/r.width*16));start()},{passive:true});
 hero.addEventListener('pointerleave',()=>{tx=ty=0;start()});
 btn.addEventListener('click',()=>{paused=!paused;state();if(paused){cancelAnimationFrame(raf);raf=0;}else start()});
 reduce.addEventListener('change',e=>{paused=e.matches;state();if(paused){cancelAnimationFrame(raf);raf=0;}else start()});
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else{cancelAnimationFrame(raf);raf=0;}},{threshold:0}).observe(hero);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else start()});
 // Independently animate each 3D CSS icon when the section is visible.
 const icons=[...document.querySelectorAll('.specialty-card')];
 icons.forEach(card=>{card.addEventListener('pointermove',e=>{if(paused||smallScreen.matches||e.pointerType==='touch')return;const r=card.getBoundingClientRect();card.style.setProperty('--ix',-(e.clientY-r.top-r.height/2)/r.height*12+'deg');card.style.setProperty('--iy',(e.clientX-r.left-r.width/2)/r.width*12+'deg')});card.addEventListener('pointerleave',()=>{card.style.setProperty('--ix','0deg');card.style.setProperty('--iy','0deg')})});
 state();start();
})();

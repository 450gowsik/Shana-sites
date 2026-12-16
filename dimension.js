(() => {
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const finePointer=matchMedia('(pointer:fine)');
 const smallScreen=matchMedia('(max-width:720px)');
 const cards='.specialty-card,.featured,.archive-card,.profile-facts,.skill-card,.timeline article,.award,.credential,.client';
 const stages=[...document.querySelectorAll('.dimension-stage')];
 const visible=new Set();
 let queued=0;
 const paused=()=>reduced.matches||document.body.classList.contains('motion-paused');
 const clear=(el,vars)=>vars.forEach(v=>el.style.removeProperty(v));
 function scrollDepth(){
   queued=0;if(paused())return;
   for(const stage of visible){
     const r=stage.getBoundingClientRect();
     const change=Math.max(-1,Math.min(1,(innerHeight*.5-r.top-r.height*.5)/(innerHeight*.6)));
     stage.style.setProperty('--scroll-depth',(change*(smallScreen.matches?4:10)).toFixed(2)+'px');
   }
 }
 function request(){if(!queued&&!paused())queued=requestAnimationFrame(scrollDepth)}
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){visible.add(e.target);request()}else{visible.delete(e.target);e.target.style.removeProperty('--scroll-depth')}}},{rootMargin:'100px'});
   stages.forEach(s=>observer.observe(s));
 }else{stages.forEach(s=>visible.add(s))}
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request,{passive:true});
 stages.forEach(stage=>{
   stage.addEventListener('pointermove',e=>{
     if(paused()||smallScreen.matches||!finePointer.matches||e.pointerType==='touch')return;
     const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
     stage.style.setProperty('--mx',(-y*17)+'deg');stage.style.setProperty('--my',(x*21)+'deg');
   },{passive:true});
   stage.addEventListener('pointerleave',()=>clear(stage,['--mx','--my']));
 });
 const enterObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('dim-in');enterObserver.unobserve(e.target)}})
 },{threshold:.05,rootMargin:'0px 0px 25px'}):null;
 function wire(root=document){
   for(const card of root.querySelectorAll(cards)){
     if(card.classList.contains('depth-card'))continue;
     card.classList.add('depth-card');
     if(enterObserver&&!paused()&&!smallScreen.matches&&!card.classList.contains('reveal')&&card.getBoundingClientRect().top>innerHeight-20){
       card.classList.add('dim-enter');enterObserver.observe(card);
     }
     card.addEventListener('pointermove',e=>{
       if(paused()||smallScreen.matches||!finePointer.matches||e.pointerType==='touch'||card.matches(':focus-within'))return;
       const r=card.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
       card.style.setProperty('--dx',((.5-y)*4.5).toFixed(2)+'deg');card.style.setProperty('--dy',((x-.5)*5.5).toFixed(2)+'deg');
       card.style.setProperty('--lift','-3px');card.style.setProperty('--shine-x',(x*100)+'%');card.style.setProperty('--shine-y',(y*100)+'%');
     },{passive:true});
     card.addEventListener('pointerleave',()=>clear(card,['--dx','--dy','--lift','--shine-x','--shine-y']));
   }
 }
 wire();
 // Offscreen artwork does not consume animation cycles while scrolling on phones.
 if('IntersectionObserver' in window){
   const motionItems=[...document.querySelectorAll('.dimension-stage,.specialty-card,.finance,.daycraft,.sentinel-art,#atelier-visual')];
   const motionObserver=new IntersectionObserver(entries=>{
     for(const e of entries)e.target.dataset.motionVisible=String(e.isIntersecting);
   },{rootMargin:'70px'});
   for(const item of motionItems){item.dataset.motionVisible='false';motionObserver.observe(item)}
   document.documentElement.classList.add('motion-viewport');
 }
 const archive=document.getElementById('archive');
 if(archive)new MutationObserver(()=>wire(archive)).observe(archive,{childList:true});
 // Respect the portfolio-wide motion switch, including all below-fold artwork.
 function resetMotion(){
   if(paused()){stages.forEach(s=>clear(s,['--mx','--my','--scroll-depth']));document.querySelectorAll('.depth-card').forEach(c=>clear(c,['--dx','--dy','--lift','--shine-x','--shine-y']));if(queued)cancelAnimationFrame(queued);queued=0;}
   else request();
 }
 new MutationObserver(resetMotion).observe(document.body,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',resetMotion);
 smallScreen.addEventListener('change',()=>{stages.forEach(s=>clear(s,['--mx','--my','--scroll-depth']));document.querySelectorAll('.depth-card').forEach(c=>clear(c,['--dx','--dy','--lift','--shine-x','--shine-y']));request()});
 request();
})();

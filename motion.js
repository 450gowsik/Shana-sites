(() => {
  'use strict';
  // Subtle motion: no particles, floating elements or animated counters.
  const progress=document.getElementById('progress-bar');
  const links=[...document.querySelectorAll('nav a')];
  const sections=links.map(a=>document.querySelector(a.hash)).filter(Boolean);
  let ticking=false;
  function update(){
    ticking=false;
    const max=document.documentElement.scrollHeight-innerHeight;
    if(progress)progress.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
    let current='';
    for(const section of sections)if(section.getBoundingClientRect().top<150)current=section.id;
    if(document.getElementById('contact').getBoundingClientRect().top<150)current='';
    links.forEach(a=>{const on=a.hash==='#'+current;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});update();
  if(matchMedia('(min-width:721px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
    const items=[...document.querySelectorAll('.section-heading,.specialty-heading,.specialty-card,.featured,.timeline article,.award,.contact-inner')];
    document.documentElement.classList.add('reveal-ready');
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}),{threshold:.07});
    for(const item of items){item.classList.add('reveal');if(item.getBoundingClientRect().top<innerHeight+80)item.classList.add('seen');else observer.observe(item)}
  }
  const cases={
    finance:{title:'Kovaion Finance',overview:'An Oracle APEX-based platform for enterprise financial operations and multi-currency accounting across business units in the UK, India and USA.',problem:'International financial teams need consistent ledger management, structured spreadsheet imports, clear approval workflows and usable reporting across multiple currencies.',solution:'Oracle APEX brings database-backed financial workflows into a single application, combining spreadsheet integration, ledger processing, approval actions and interactive financial visualizations.',flow:['Spreadsheet import','Oracle Database','Oracle APEX workflows','Financial reporting'],highlights:['Multi-currency financial operations and ledger management','Spreadsheet import and validation','Financial review and approval workflows','Interactive dashboards and reporting','Oracle APEX, SQL and PL/SQL implementation'],note:'Enterprise Oracle APEX project · Kovaion Finance. Project overview only; no private financial records are shown.',repo:'https://github.com/450gowsik/Kovaion_finance'},
    daycraft:{title:'DayCraft',overview:'A bilingual, mobile-first employment platform connecting unskilled and semi-skilled workers with people and organizations offering daily work.',problem:'Workers need accessible access to job opportunities; employers need a structured way to publish work and track applications.',solution:'Role-based employer and worker experiences connect job discovery, application status and hiring workflows within one MERN application.',flow:['React interface','Node / Express APIs','MongoDB','AWS deployment'],highlights:['Bilingual interface and role-based access','Job posting, discovery and status tracking','Email, Google and phone authentication workflows','AWS deployment and containerization experience'],note:'Research: IRJMETS, Volume 7, Issue 11 (November 2025).',repo:'https://github.com/450gowsik/Daycraft',demo:'http://3.94.69.229/'},
    sentinel:{title:'SENTINEL',overview:'An AI-driven crowd intelligence project created by the Hack Horizon team for YUKTA 2026, with real-time risk perception and route optimization.',problem:'Crowd safety requires early detection of increasing density and unusual movement patterns before risks become harder to manage.',solution:'A computer-vision pipeline combines detection, tracking and motion analysis with density estimation, anomaly detection and predictive routing.',flow:['YOLOv8 detection','DeepSORT tracking','Density & risk','Route optimization'],highlights:['Computer vision and crowd density estimation','Optical flow and anomaly detection','LSTM-based prediction and A* route optimization','Top 17 of 410+ teams at YUKTA 2026'],note:'Hackathon finalist · PSG iTech, February 2026.',image:'/Hackthon-project.png',repo:'https://github.com/450gowsik/Sentinel'}
  };
  const dialog=document.getElementById('case-dialog');let opener=null;
  document.querySelectorAll('[data-case]').forEach(btn=>btn.addEventListener('click',()=>{const c=cases[btn.dataset.case];if(!c)return;opener=btn;document.getElementById('case-title').textContent=c.title;document.getElementById('case-content').innerHTML='<p class="case-summary">'+c.overview+'</p><h3>The challenge</h3><p>'+c.problem+'</p><h3>Approach</h3><p>'+c.solution+'</p><div class="case-flow" aria-label="High-level workflow">'+c.flow.map((v,i)=>'<span>'+v+'</span>'+(i<c.flow.length-1?'<i aria-hidden="true">→</i>':'')).join('')+'</div>'+(c.image?'<img class="case-preview" src="'+c.image+'" alt="Original SENTINEL project dashboard" onerror="this.hidden=true">':'')+'<h3>Project highlights</h3><ul>'+c.highlights.map(h=>'<li>'+h+'</li>').join('')+'</ul><div class="case-note">'+c.note+'</div><div class="project-links"><a href="'+c.repo+'" target="_blank" rel="noopener">View repository</a>'+(c.demo?'<a href="'+c.demo+'" target="_blank" rel="noopener">Original demo</a>':'')+'</div>';dialog.showModal();document.getElementById('close-case').focus()}));
  document.getElementById('close-case').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>opener?.focus());
})();

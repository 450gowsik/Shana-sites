const github='https://github.com/450gowsik/';
const base=location.origin+'/';
const projects=[
{title:'Student Management System',cat:'full',desc:'Flask academic platform with admin, staff and student roles, SGPA/CGPA grading, attendance and CRUD for the Anna University pattern.',tags:['Python','Flask','SQL','Jinja2'],repo:'student_management_system_siet',demo:'http://13.204.68.194:5000/login'},
{title:'Highly Available AWS Architecture',cat:'cloud',desc:'Scalable EC2 infrastructure with an Application Load Balancer, Auto Scaling Groups across isolated VPC subnets and S3 storage.',tags:['EC2','ALB','Auto Scaling','VPC','S3'],evidence:'aws-ec2-instances.png'},
{title:'Serverless REST API',cat:'cloud',desc:'Event-driven Python Lambda backend with CRUD operations, API Gateway integration and DynamoDB storage.',tags:['Lambda','API Gateway','DynamoDB','Python'],evidence:'serverless-api-gateway.png'},
{title:'Static Site Hosting',cat:'cloud',desc:'Global static-site delivery with S3 versioning, CloudFront CDN, IAM policies and HTTPS enforcement.',tags:['S3','CloudFront','IAM','HTTPS'],evidence:'aws-s3-bucket-properties.png'},
{title:'Python Voice Assistant & QR Generator',cat:'python',desc:'Voice-command automation for hands-free interaction and dynamic QR code generation.',tags:['Python','Automation','NLP'],demo:'https://sqxunfkkf2myty6xznmxv5o4gu0vursa.lambda-url.ap-south-1.on.aws/'},
{title:'Ecommerce Analytics Dashboard',cat:'full',desc:'SQL-backed Flask and Chart.js dashboard showing revenue trends and top customers.',tags:['Flask','MySQL','Chart.js'],repo:'ecommerce-analytics-dashboard'},
{title:'QR Code Generator (Python)',cat:'python',desc:'Lightweight command-line tool that accepts a URL and saves a QR code as a PNG image.',tags:['Python','CLI'],repo:'qr-code-generator-python',demo:'https://vbbgyo3ulk.execute-api.us-east-1.amazonaws.com/dev'},
{title:'Italian Restaurant Website',cat:'web',desc:'Responsive restaurant site with a dark theme, menu UI, gallery and contact form.',tags:['HTML','CSS','JavaScript'],repo:'italian-Restaurant-Website',demo:'http://italian-restaurant-pro-aws-ui-819720040591.s3-website-us-east-1.amazonaws.com/'},
{title:'Bus Reservation (JDBC Template)',cat:'web',desc:'Java template for JDBC batch processing, efficient SQL updates and transaction management.',tags:['Java','JDBC'],repo:'BUS_RESERVATION',demo:'http://aws-bus-booking-ui-819720040591.s3-website-us-east-1.amazonaws.com/'},
{title:'Selenium Automation (Mini Project)',cat:'python',desc:'Automated browser tests with Selenium WebDriver and PyTest covering logins and form workflows.',tags:['Python','Selenium','PyTest'],repo:'Selenium-Automation-Mini-Project'},
{title:'Quiz App API',cat:'web',desc:'Interactive quiz application with API-backed questions, scoring and timed sessions.',tags:['JavaScript','API'],repo:'quiz-app-api',demo:'https://gowsikbucketon2027.s3.ap-south-2.amazonaws.com/index.html'},
{title:'To-Do List (JS)',cat:'web',desc:'Interactive task list showcasing DOM manipulation and local persistence.',tags:['JavaScript','LocalStorage'],repo:'todo-list-js',demo:'https://gowsikbucketon2027.s3.ap-south-2.amazonaws.com/todo-list/index.html'},
{title:'Stopwatch & Timer',cat:'web',desc:'Web-based stopwatch and countdown timer with start, pause and reset controls.',tags:['JavaScript'],repo:'stopwatch-timer-web'},
{title:'Weather Detector',cat:'web',desc:'Weather application fetching real-time conditions from an external API by city.',tags:['API','JavaScript'],repo:'weather-detector-web',demo:'http://aws-weather-detector-ui-819720040591.s3-website-us-east-1.amazonaws.com/'},
{title:'Post Manager Dashboard',cat:'full',desc:'React and Tailwind admin dashboard for creating, searching, filtering and editing posts with tags and local persistence.',tags:['React','Tailwind'],repo:'post-manager-dashboard'},
{title:'Java Console Projects',cat:'web',desc:'Collection of Java console utilities and exam seating arrangement implementations demonstrating OOP fundamentals.',tags:['Java','OOP'],repo:'java-console-projects'},
{title:'Dev Blog Platform',cat:'full',desc:'Curated developer blog with 100+ posts about React, Node, Python and DevOps, including Docker and CI notes.',tags:['Full Stack','Docker'],repo:'dev-blog-platform'}
];
const categories={full:'Full stack',cloud:'Cloud architecture',python:'Python & automation',web:'Web & tools'};
let filter='all', query='', expanded=false;
const archive=document.querySelector('#archive'),more=document.querySelector('#more-projects'),count=document.querySelector('#project-count');
function link(href,label){return '<a href="'+href+'" target="_blank" rel="noopener">'+label+'</a>'}
function tags(items){return '<div class="tags">'+items.map(s=>'<span>'+s+'</span>').join('')+'</div>'}
function renderProjects(){let result=projects.filter(p=>(filter==='all'||p.cat===filter)&&[p.title,p.desc,...p.tags].join(' ').toLowerCase().includes(query.toLowerCase()));const visible=expanded||filter!=='all'||query?result:result.slice(0,6);archive.innerHTML=visible.map(p=>'<article class="archive-card"><span class="category">'+categories[p.cat]+'</span><h3>'+p.title+'</h3><p>'+p.desc+'</p>'+tags(p.tags)+'<div class="project-links">'+link(p.repo?github+p.repo:'https://github.com/450gowsik',p.repo?'Repository':'GitHub profile')+(p.demo?link(p.demo,'Original demo'):'')+(p.evidence?link(base+p.evidence,'Architecture evidence'):'')+'</div></article>').join('');count.textContent=result.length+' '+(filter==='all'&&!query?'additional ':'')+'project'+(result.length===1?'':'s');document.querySelector('#archive-empty').hidden=!!result.length;more.hidden=filter!=='all'||!!query||result.length<=6;more.textContent=expanded?'Show fewer projects':'Show all '+result.length+' projects';}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});renderProjects()}));
document.querySelector('#project-search').addEventListener('input',e=>{query=e.target.value.trim();renderProjects()});more.addEventListener('click',()=>{expanded=!expanded;renderProjects();if(!expanded)document.querySelector('.project-toolbar').scrollIntoView({behavior:'smooth',block:'start'})});renderProjects();
const certs=[
['HackerRank SQL (Advanced)','Feb 2026','Advanced SQL queries, data analysis and database optimization.','SQL-from-rankerhack.png'],
['Node.js REST API Mastery','Jan 2026','Node.js and Express API development and backend architecture.','Restapi%20with%20node.png'],
['AWS Essentials & Cloud Architecture','Dec 2025','AWS compute, storage, IAM, networking, load balancing and serverless foundations.','AWS-CEN-Image.png'],
['Python Programming Mastery','Dec 2025','Python programming, automation and backend scripting.','Python-programming.png'],
['Full Stack Internship Recognition','Oct 2025','Triple One Solutions — hands-on MERN development and internship performance recognition.','INTERNSHIP_image-02.png'],
['Full Stack Training','Sep 2025','Triple One Solutions — full-stack training in scalable web applications.','intership-image-02.png']
];
document.querySelector('#credentials').innerHTML=certs.map(c=>'<article class="credential"><a class="credential-image" href="'+base+c[3]+'" target="_blank" rel="noopener"><span>Certificate</span><img alt="'+c[0]+' certificate" src="'+base+c[3]+'" loading="lazy" onerror="this.hidden=true"></a><span class="date">'+c[1]+'</span><h4>'+c[0]+'</h4><p>'+c[2]+'</p><a class="text-link" href="'+base+c[3]+'" target="_blank" rel="noopener">View certificate</a></article>').join('');
const clients=[
['SP','Soundariya Parlour','Beauty business website','Client website for Soundariya Parlour, with a branded online presence and a publicly accessible website hosted on Vercel.',['Web development','HTML','Vercel'],'https://soundariya-parlour.vercel.app/','https://github.com/450gowsik/soundariya-parlour'],
['SI','Smiles India Vidyashram','School website','Clean, responsive school website presenting institutional information for parents and visitors.',['Responsive design','CI/CD','Freelance'],'https://smilesindiavidyashram.com/'],
['BM','Bright Minds Vidyodaya','CBSE school website','Website covering admissions, academics, events, infrastructure, activities and contact information.',['Admissions','Responsive design','CI/CD'],'https://www.brightmindsvidyodaya.com/'],
['AE','Arunai Engineering College','Institution website','Institution-focused web presence organizing college resources, academics, facilities and contact pathways.',['Academic content','Responsive design','CI/CD'],'https://www.arunai.org/'],
['SM','Student Management System','Web application','Role-based academic records, attendance and SGPA/CGPA calculation support for managing student data.',['Flask','Student ERP','Role-based access'],'http://13.204.68.194:5000/']
];
document.querySelector('#clients').innerHTML=clients.map(c=>'<article class="client"><div class="client-mark">'+c[0]+'</div><div><span class="type">'+c[2]+'</span><h3>'+c[1]+'</h3><p>'+c[3]+'</p>'+tags(c[4])+'<div class="client-links"><a class="text-link" href="'+c[5]+'" target="_blank" rel="noopener">Visit website</a>'+(c[6]?'<a class="text-link" href="'+c[6]+'" target="_blank" rel="noopener">View repository</a>':'')+'</div></div></article>').join('');
const menu=document.querySelector('.mobile-menu'),nav=document.querySelector('nav');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('gowsikbabubabu@gmail.com');status.textContent='Email address copied.'}catch(e){status.textContent='Email: gowsikbabubabu@gmail.com'}});
// Submit to the activated email relay without a navigation or mail client.
const contactForm=document.querySelector('#contact-form');
const feedback=document.querySelector('#contact-feedback');
const sendButton=document.querySelector('#send-email');
const whatsappForm=document.querySelector('#whatsapp-form');
const enquirySubject=document.querySelector('#email-subject');
const defaultWhatsapp='Hi Gowsik, I found your portfolio and would like to connect.';
function updateContactLinks(){
  const form=new FormData(contactForm);
  const name=String(form.get('name')||'').trim(),email=String(form.get('email')||'').trim(),subject=String(form.get('subject')||'').trim(),msg=String(form.get('message')||'').trim();
  const text=[name?'Hi Gowsik, I am '+name+'.':defaultWhatsapp,subject?'Subject: '+subject:'',msg,email?'Email: '+email:''].filter(Boolean).join('\n\n');
  whatsappForm.href='https://wa.me/919025127028?text='+encodeURIComponent(text);
  enquirySubject.value=subject?'Portfolio enquiry: '+subject:'New portfolio enquiry';
}
function showContactStatus(message,type){
  feedback.hidden=false;
  feedback.className='form-feedback '+type;
  feedback.textContent=message;
}
contactForm.addEventListener('input',updateContactLinks);
contactForm.addEventListener('change',updateContactLinks);
// Use FormSubmit's regular POST and its documented thank-you redirect inside
// an invisible frame; the visitor always stays on the portfolio.
const receiptFrame=document.querySelector('#email-receipt-frame');
const contactNext=document.querySelector('#contact-next');
let pendingReceipt=null,confirmationTimer=null,slowTimer=null;
function finishSend(){
  clearTimeout(confirmationTimer);clearTimeout(slowTimer);
  contactForm.removeAttribute('aria-busy');
  sendButton.disabled=false;sendButton.textContent='Send message';
}
function confirmedReceipt(){
  if(!pendingReceipt)return;
  pendingReceipt=null;finishSend();
  showContactStatus('Message sent successfully! Thank you for getting in touch.','success');
  contactForm.reset();updateContactLinks();
}
receiptFrame.addEventListener('load',()=>{
  if(!pendingReceipt)return;
  try{
    const url=new URL(receiptFrame.contentWindow.location.href);
    if(url.origin===location.origin&&['/contact-receipt','/contact-receipt.html'].includes(url.pathname)&&url.searchParams.get('receipt')===pendingReceipt)confirmedReceipt();
  }catch{ /* Cross-origin loading is expected. Only our receipt is trusted. */ }
});
contactForm.querySelector('input[name="_url"]').value=location.origin+'/';
contactForm.addEventListener('submit',e=>{
  if(sendButton.disabled){e.preventDefault();return;}
  updateContactLinks();
  if(String(new FormData(contactForm).get('_honey')||'').trim()){e.preventDefault();return;}
  pendingReceipt=crypto.randomUUID();
  contactNext.value=location.origin+'/contact-receipt?receipt='+encodeURIComponent(pendingReceipt);
  sendButton.disabled=true;
  sendButton.textContent='Sending…';
  contactForm.setAttribute('aria-busy','true');
  showContactStatus('Submitting your enquiry…','pending');
  slowTimer=setTimeout(()=>showContactStatus('Your enquiry has been submitted for processing. Waiting for email confirmation…','pending'),5000);
  confirmationTimer=setTimeout(()=>{
    finishSend();
    showContactStatus('Your enquiry was submitted for processing. Email confirmation is still pending. Please avoid duplicate submissions.','notice');
  },45000);
});
updateContactLinks();
sendButton.disabled=false;

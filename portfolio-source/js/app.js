(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const icons=()=>{try{lucide.createIcons()}catch(e){}};icons();
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;
 if(t.classList.contains('reveal-hidden')){t.classList.remove('reveal-hidden');t.classList.add('reveal-visible')}
 if(t.classList.contains('text-reveal-ready'))t.classList.add('text-reveal-visible');io.unobserve(t)}}),{threshold:.15});
$$('.reveal-hidden,.text-reveal-ready').forEach(el=>io.observe(el));
/* navbar: indicator, scroll spy, mobile menu */
const nav=$('.navbar'),links=$$('#navLinks a'),ind=$('.glass-indicator');let current=links[0];
function moveInd(a){if(!a||!ind)return;ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)'}
function setActive(a){current=a;links.forEach(l=>l.classList.toggle('active',l===a));moveInd(a)}
const secs=links.map(a=>$(a.getAttribute('href')));
function spy(){const y=scrollY+innerHeight*.35;let idx=0;secs.forEach((s,i)=>{if(s&&s.offsetTop<=y)idx=i});
 if(innerHeight+scrollY>=document.body.scrollHeight-4)idx=secs.length-1;if(links[idx]!==current)setActive(links[idx])}
addEventListener('scroll',spy,{passive:true});addEventListener('resize',()=>moveInd(current));
links.forEach(a=>{a.addEventListener('mouseenter',()=>moveInd(a));a.addEventListener('click',()=>nav.classList.remove('menu-open'))});
$('#navLinks').addEventListener('mouseleave',()=>moveInd(current));
$('#menuToggle').addEventListener('click',()=>nav.classList.toggle('menu-open'));
setTimeout(()=>{spy();moveInd(current)},50);document.fonts&&document.fonts.ready.then(()=>moveInd(current));
/* custom cursor */
const cur=$('#customCursor');
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 document.body.classList.add('cursor-enabled');
 addEventListener('mousemove',e=>{cur.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';cur.classList.add('visible');
  const t=e.target.closest&&e.target.closest('a,button,.project-preview,input,textarea');
  cur.classList.toggle('is-hover',!!t);const p=e.target.closest&&e.target.closest('.project-preview');
  cur.classList.toggle('is-context',!!p);$('.cursor-label',cur).textContent=p?'VIEW':''});
 document.addEventListener('mouseleave',()=>cur.classList.remove('visible'));
 addEventListener('mousedown',()=>{cur.classList.add('is-clicking');const r=$('.cursor-ripple',cur);r.classList.remove('active');void r.offsetWidth;r.classList.add('active')});
 addEventListener('mouseup',()=>cur.classList.remove('is-clicking'));
}
/* glass reflection + magnetic buttons */
$$('.glass-reflection').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();
 el.style.setProperty('--mouse-x',(e.clientX-r.left)+'px');el.style.setProperty('--mouse-y',(e.clientY-r.top)+'px');el.classList.add('reflection-active')});
 el.addEventListener('mouseleave',()=>el.classList.remove('reflection-active'))});
$$('.magnetic-btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
 b.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});
 b.addEventListener('mouseleave',()=>{b.style.translate=''})});
/* project modal */
const DATA=[
 {f:['Employee records & profiles','Role-based dashboard','Search, filter and sort','REST API integration']},
 {f:['Menu selection & categories','Live order cart','Automatic totals & billing','Fast, responsive POS layout']},
 {f:['AI-driven decision analysis','Automatic SWOT breakdown','Side-by-side option scoring','Clear, shareable summaries']}];
const modal=$('#projectModal');
$$('.project-card').forEach((card,i)=>{$('.project-preview',card).addEventListener('click',()=>{
 $('#modalImage').src=$('.project-preview img',card).src;$('#modalImage').alt=$('.project-preview img',card).alt;
 $('#modalCategory').textContent=$('.project-number',card).textContent;
 $('#modalTitle').textContent=$('h3',card).textContent;
 $('#modalDescription').textContent=$('.project-content > p',card).textContent;
 $('#modalFeatures').innerHTML=DATA[i].f.map(t=>'<div class="modal-feature"><i data-lucide="check"></i>'+t+'</div>').join('');
 $('#modalTechnologies').innerHTML=$$('.project-tags span',card).map(s=>'<span>'+s.textContent+'</span>').join('');
 $('#modalLinks').innerHTML=$$('.project-links a',card).map(a=>'<a href="'+a.getAttribute('href')+'" target="_blank" rel="noopener">'+a.textContent.trim()+' <i data-lucide="arrow-up-right"></i></a>').join('');
 icons();modal.showModal();document.body.classList.add('modal-open')})});
const closeModal=()=>modal.close();
$('#modalClose').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
modal.addEventListener('close',()=>document.body.classList.remove('modal-open'));
/* toast + contact form */
const toast=$('#glassToast');let tt;
function showToast(type,title,msg){toast.className='glass-toast '+type;$('#toastTitle').textContent=title;$('#toastMessage').textContent=msg;
 $('#toastIcon').innerHTML='<i data-lucide="'+(type==='success'?'check':'x')+'"></i>';icons();
 void toast.offsetWidth;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),5000)}
$('#toastClose').addEventListener('click',()=>toast.classList.remove('show'));
const form=$('#contactForm'),status=$('#formStatus');
form.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form));let err='';
 if(!d.name.trim())err='Please enter your name.';
 else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()))err='Please enter a valid email address.';
 else if(!d.subject.trim())err='Please add a subject.';
 else if(d.message.trim().length<10)err='Your message should be at least 10 characters.';
 if(err){status.textContent=err;status.style.color='rgb(185,74,72)';showToast('error','Check your details',err);return}
 const btn=$('.send-btn',form);btn.disabled=true;status.textContent='Sending…';status.style.color='rgb(113,103,95)';
 setTimeout(()=>{btn.disabled=false;form.reset();status.textContent='Thanks! Your message passed validation.';status.style.color='rgb(67,132,91)';
  showToast('success','Message ready','Form works. No mail server is connected in this preview.')},900)});
/* 3D model (stand-in for the Littlest Tokyo model, which wasn't supplied) */
(function(){const box=$('#three-container'),cv=$('canvas',box);
 if(!window.THREE){box.innerHTML='<div class="model-placeholder"><i data-lucide="box"></i><p>3D MODEL</p></div>';icons();return}
 const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);cam.position.z=7;
 sc.add(new THREE.AmbientLight(0xfff3e6,.7));const dl=new THREE.DirectionalLight(0xffffff,1);dl.position.set(4,5,6);sc.add(dl);
 const m=new THREE.Mesh(new THREE.TorusKnotGeometry(1.5,.5,160,24),new THREE.MeshStandardMaterial({color:0xc5a47e,metalness:.75,roughness:.25}));sc.add(m);
 let mx=0,my=0;box.addEventListener('mousemove',e=>{const b=box.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5});
 function size(){const w=box.clientWidth,h=box.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 size();addEventListener('resize',size);
 (function loop(){m.rotation.y+=.006;m.rotation.x+=(my*.8-m.rotation.x)*.05;m.position.x+=(mx*1.2-m.position.x)*.05;r.render(sc,cam);requestAnimationFrame(loop)})();
})();
})();

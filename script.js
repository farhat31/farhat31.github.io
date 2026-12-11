const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* Cat: walks along the bottom as you scroll */
const cat=$('#cat');let last=scrollY,dir=1,t;
function moveCat(){
  const max=document.documentElement.scrollHeight-innerHeight,p=max>0?scrollY/max:0;
  if(scrollY!==last){dir=scrollY>last?1:-1;last=scrollY}
  cat.style.transform=`translateX(${p*(innerWidth-64)}px) scaleX(${dir})`;
  cat.classList.add('walk');clearTimeout(t);t=setTimeout(()=>cat.classList.remove('walk'),150);
}
if(cat){addEventListener('scroll',moveCat,{passive:true});moveCat()}

/* Highlight nav link for the section in view (home page) */
const secs=$$('main section[id]');
if(secs.length){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const id=e.target.id==='about'?'top':e.target.id;
    $$('.nav a.l[data-s]').forEach(a=>a.classList.toggle('on',a.dataset.s===id));
  }),{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(s=>io.observe(s));
}

/* Timeline arrows */
const tl=$('#tl');
if(tl){$('#prev').onclick=()=>tl.scrollBy({left:-340,behavior:'smooth'});$('#next').onclick=()=>tl.scrollBy({left:340,behavior:'smooth'})}

/* Projects (edit this list) */
const PROJECTS=[
 {t:'City Bike Demand',c:'Data',d:'Forecasting bike-share rentals with an interactive dashboard.',l:'https://github.com/farhat31/bike-demand'},
 {t:'Starfall Drifter',c:'Games',d:'A one-button space survival game, playable in the browser.',l:'https://farhat31.itch.io/starfall'},
 {t:'Habit Quest',c:'Web',d:'A habit tracker that turns streaks into levels.',l:'https://farhat31.github.io/habit-quest'}
];
const grid=$('#grid');
if(grid){
  const draw=f=>{grid.innerHTML=PROJECTS.filter(p=>p.c===f).map(p=>`<article class="pcard"><div class="shot">Add screenshot</div><h3>${p.t}</h3><p>${p.d}</p><a href="${p.l}" target="_blank" rel="noopener">View project</a></article>`).join('')||'<p>No projects here yet.</p>'};
  $$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));draw(b.dataset.f)});
  draw('Data');
}
// Main script for interactive portfolio
// Lightweight vanilla JS: typing, particles, scroll reveal, counters, skills, form
(function(){
  'use strict';

  // --- Loading screen ---
  window.addEventListener('load', ()=>{
    const loader = document.getElementById('loading-screen');
    setTimeout(()=>{loader.style.opacity=0;loader.style.pointerEvents='none';setTimeout(()=>loader.remove(),600)},450);
  });

  // --- Typing animation ---
  const nameEl = document.getElementById('typed-name');
  const nameText = 'Christian John Blanco';
  let i=0;
  function type(){
    if(i<=nameText.length){
      nameEl.textContent = nameText.slice(0,i);
      i++;setTimeout(type,80);
    }
  }
  setTimeout(type,600);

  // --- Simple particle system (canvas) ---
  const canvas = document.getElementById('particle-canvas');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let w, h, particles=[];
    function resize(){w=canvas.width=canvas.offsetWidth;h=canvas.height=canvas.offsetHeight}
    window.addEventListener('resize',resize);resize();

    function create(){
      particles=[];for(let p=0;p<40;p++){particles.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+0.6,vx:(Math.random()-0.5)*0.2,vy:(Math.random()-0.5)*0.2,alpha:Math.random()*0.6+0.2})}
    }
    create();
    function update(){
      ctx.clearRect(0,0,w,h);
      for(const p of particles){
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<0)p.x=w; if(p.x>w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0;
        ctx.beginPath();
        ctx.fillStyle = `rgba(46,123,255,${p.alpha})`;
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
      }
      requestAnimationFrame(update);
    }
    update();
  }

  // --- Scroll reveal and active nav ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  function onScroll(){
    const sc = window.scrollY + (window.innerHeight/2);
    sections.forEach(sec=>{
      const top = sec.offsetTop;
      const id = sec.id;
      if(sc >= top){
        navLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href') === '#'+id));
      }
      // reveal
      if(window.scrollY + window.innerHeight > top + 80){sec.classList.add('reveal')}
    });
    // back-to-top
    document.getElementById('back-to-top').style.display = window.scrollY>300 ? 'block' : 'none';
  }
  window.addEventListener('scroll',onScroll);onScroll();

  // --- Stat counters ---
  const counters = document.querySelectorAll('.stat-value[data-target]');
  const isInView = el => {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight && rect.bottom >= 0;
  }
  function animateCounters(){
    counters.forEach(c=>{
      if(c.dataset._done) return;
      if(isInView(c)){
        const target = c.getAttribute('data-target');
        if(isNaN(target)) { c.textContent = target; c.dataset._done = 1; return }
        let start=0;const end = parseInt(target,10);const dur=1200;const step = timestamp=>{
          if(!c._start) c._start=timestamp;
          const progress = Math.min((timestamp-c._start)/dur,1);
          c.textContent = Math.floor(progress*end);
          if(progress<1) requestAnimationFrame(step); else c.dataset._done=1;
        };
        requestAnimationFrame(step);
      }
    })
  }
  window.addEventListener('scroll',animateCounters);animateCounters();

  // --- Skill bars animate on view ---
  const bars = document.querySelectorAll('.bar');
  function animateBars(){
    bars.forEach(b=>{
      if(b.dataset.done) return;
      if(isInView(b)){
        const fill = b.querySelector('.fill');
        fill.style.width = b.getAttribute('data-percent') + '%';
        b.dataset.done = 1;
      }
    })
  }
  window.addEventListener('scroll',animateBars);animateBars();

  // --- Smooth scroll for nav links ---
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  });

  // --- Ripple effect for buttons ---
  document.addEventListener('click',e=>{
    const btn = e.target.closest('.btn');
    if(!btn) return;
    const r = document.createElement('span');
    r.className='ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width,rect.height);
    r.style.width = r.style.height = size+'px';
    r.style.left = (e.clientX - rect.left - size/2)+'px';
    r.style.top = (e.clientY - rect.top - size/2)+'px';
    btn.appendChild(r);
    setTimeout(()=>r.remove(),600);
  });

  // --- Contact form (fake submit) ---
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const status = document.getElementById('form-status');
      status.textContent = 'Sending…';
      // simple validation
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      if(!name.value || !email.value || !message.value){status.textContent='Please fill required fields.';status.style.color='salmon';return}
      // simulate async send
      setTimeout(()=>{status.textContent='Message sent — thank you!';status.style.color='lightgreen';form.reset()},900);
    })
  }

  // --- Back to top ---
  document.getElementById('back-to-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // --- Accessibility: reduce motion preference ---
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if(mq.matches){
    document.querySelectorAll('*').forEach(n=>n.style.transition='none');
  }

})();

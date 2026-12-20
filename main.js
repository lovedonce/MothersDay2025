/* ═══════════════════════════════════════════════════
   AMMA — MOTHER'S DAY  |  main.js
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── CUSTOM CURSOR ───────────────────────────────── */
const cursor     = document.querySelector('.cursor');
const cursorRing = document.querySelector('.cursor-ring');
if (cursor && cursorRing) {
  let mx=0,my=0, rx=0,ry=0;
  document.addEventListener('mousemove', e => {
    mx=e.clientX; my=e.clientY;
    cursor.style.left     = mx+'px';
    cursor.style.top      = my+'px';
  });
  (function animRing(){
    rx += (mx-rx)*0.12;
    ry += (my-ry)*0.12;
    cursorRing.style.left = rx+'px';
    cursorRing.style.top  = ry+'px';
    requestAnimationFrame(animRing);
  })();
  document.querySelectorAll('a,button,[class*="card"],[class*="polaroid"]').forEach(el=>{
    el.addEventListener('mouseenter',()=>{
      cursorRing.style.width='60px'; cursorRing.style.height='60px';
      cursorRing.style.borderColor='rgba(244,163,181,0.9)';
    });
    el.addEventListener('mouseleave',()=>{
      cursorRing.style.width='36px'; cursorRing.style.height='36px';
      cursorRing.style.borderColor='rgba(244,163,181,0.5)';
    });
  });
}

/* ── LOADING SCREEN ──────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  // ── Init AOS immediately so elements are NEVER stuck invisible
  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  // ── Guaranteed fallback: after 4s, force-reveal any data-aos elements still hidden
  setTimeout(() => {
    document.querySelectorAll('[data-aos]').forEach(el => {
      el.classList.add('aos-animate');
      el.style.opacity = '';
      el.style.transform = '';
    });
  }, 4000);

  // Hero CTA — wire up immediately so it always works
  const heroCta = document.querySelector('.hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById('quotes');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initAnimations();
  }, 3000);
});
document.body.style.overflow = 'hidden';

/* ── PARTICLE CANVAS ─────────────────────────────── */
(function initParticles(){
  const canvas = document.getElementById('particleCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles=[];

  function resize(){
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = [
    'rgba(244,163,181,',
    'rgba(201,184,232,',
    'rgba(255,200,220,',
    'rgba(253,180,200,',
    'rgba(201,149,108,',
  ];

  function createParticle(){
    return {
      x: Math.random()*W,
      y: Math.random()*H,
      r: Math.random()*2 + 0.3,
      color: COLORS[Math.floor(Math.random()*COLORS.length)],
      vx: (Math.random()-0.5)*0.15,
      vy: -Math.random()*0.3 - 0.1,
      alpha: Math.random()*0.5 + 0.1,
      alphaDir: 1,
      alphaSpeed: Math.random()*0.003+0.001,
    };
  }

  for(let i=0;i<80;i++) particles.push(createParticle());

  function draw(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.alpha += p.alphaSpeed * p.alphaDir;
      if(p.alpha>0.6||p.alpha<0.05) p.alphaDir*=-1;
      p.x += p.vx; p.y += p.vy;
      if(p.y < -5) { p.y=H+5; p.x=Math.random()*W; }
      if(p.x<-5||p.x>W+5) p.x=Math.random()*W;

      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── FLOATING HEARTS ─────────────────────────────── */
(function spawnHearts(){
  const hearts = ['❤️','💕','💖','💗','💓','🌸','✨'];
  function spawn(){
    const el = document.createElement('div');
    el.className = 'float-heart';
    el.textContent = hearts[Math.floor(Math.random()*hearts.length)];
    el.style.cssText = `
      --left:${Math.random()*100}%;
      --dur:${6+Math.random()*6}s;
      --delay:${Math.random()*4}s;
      --size:${0.8+Math.random()*1.2}rem;
    `;
    document.body.appendChild(el);
    const totalDur = (parseFloat(el.style.getPropertyValue('--dur'))||6)*1000 + 4000;
    setTimeout(()=> el.remove(), totalDur);
  }
  setInterval(spawn, 1200);
  for(let i=0;i<6;i++) setTimeout(spawn, i*400);
})();

/* ── FALLING PETALS ──────────────────────────────── */
(function spawnPetals(){
  const colors = [
    'rgba(244,163,181,0.6)','rgba(255,200,225,0.5)',
    'rgba(201,184,232,0.5)','rgba(253,200,210,0.4)',
  ];
  function spawn(){
    const el = document.createElement('div');
    el.className = 'petal';
    const size = 5 + Math.random()*10;
    el.style.cssText = `
      --pleft:${Math.random()*100}%;
      --pd:${7+Math.random()*8}s;
      --pdelay:${Math.random()*3}s;
      --pw:${size}px;
      --pc:${colors[Math.floor(Math.random()*colors.length)]};
      --pdrift:${(Math.random()-0.5)*80}px;
    `;
    document.body.appendChild(el);
    const totalDur = (parseFloat(el.style.getPropertyValue('--pd'))||7)*1000 + 3000;
    setTimeout(()=> el.remove(), totalDur);
  }
  setInterval(spawn, 800);
  for(let i=0;i<10;i++) setTimeout(spawn, i*300);
})();

/* ── SPARKLE ON CLICK ────────────────────────────── */
document.addEventListener('click', e=>{
  for(let i=0;i<8;i++){
    const sp = document.createElement('div');
    const angle = (360/8)*i;
    const dist  = 30+Math.random()*30;
    sp.style.cssText = `
      position:fixed; left:${e.clientX}px; top:${e.clientY}px;
      width:4px; height:4px; border-radius:50%;
      background:radial-gradient(circle,#f4a3b5,#c9b8e8);
      pointer-events:none; z-index:9999;
      transform:translate(-50%,-50%);
      animation:sparkOut 0.6s ease forwards;
      --sx:${Math.cos(angle*Math.PI/180)*dist}px;
      --sy:${Math.sin(angle*Math.PI/180)*dist}px;
    `;
    document.body.appendChild(sp);
    setTimeout(()=>sp.remove(),700);
  }
});
const sparkStyle = document.createElement('style');
sparkStyle.textContent = `@keyframes sparkOut{to{transform:translate(calc(-50% + var(--sx)),calc(-50% + var(--sy)));opacity:0;}}`;
document.head.appendChild(sparkStyle);

/* ── MUSIC ───────────────────────────────────────── */
function initMusic(){
  const btn   = document.getElementById('musicBtn');
  const audio = document.getElementById('bgMusic');
  if(!btn||!audio) return;

  let playing = false;
  btn.addEventListener('click', ()=>{
    if(playing){
      audio.pause();
      playing=false;
      btn.classList.remove('playing');
      btn.innerHTML = getMusicIcon(false);
    } else {
      audio.play().catch(()=>{});
      playing=true;
      btn.classList.add('playing');
      btn.innerHTML = getMusicIcon(true);
    }
  });
  // Try autoplay
  setTimeout(()=>{
    audio.volume=0;
    audio.play().then(()=>{
      // Fade in
      let v=0;
      const fIn=setInterval(()=>{ v=Math.min(v+0.02,0.45); audio.volume=v; if(v>=0.45)clearInterval(fIn); },80);
      playing=true;
      btn.classList.add('playing');
      btn.innerHTML = getMusicIcon(true);
    }).catch(()=>{});
  },3500);
}

function getMusicIcon(isPlaying){
  if(isPlaying){
    return `<svg viewBox="0 0 24 24" fill="none" stroke="rgba(244,163,181,0.9)" stroke-width="1.8" stroke-linecap="round">
      <rect x="6" y="4" width="4" height="16" rx="1" fill="rgba(244,163,181,0.5)"/>
      <rect x="14" y="4" width="4" height="16" rx="1" fill="rgba(244,163,181,0.5)"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="rgba(244,163,181,0.5)" stroke="rgba(244,163,181,0.9)" stroke-width="1.8" stroke-linecap="round">
    <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
  </svg>`;
}

/* ── TYPEWRITER ──────────────────────────────────── */
function startTypewriter(){
  const el = document.getElementById('typewriter');
  if(!el) return;
  const fullText = el.dataset.text || '';
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'tw-cursor';
  el.appendChild(cursor);

  let i=0;
  function type(){
    if(i<fullText.length){
      cursor.before(fullText[i++]);
      setTimeout(type, 55 + Math.random()*30);
    } else {
      setTimeout(()=>{ cursor.style.display='none'; },2000);
    }
  }
  setTimeout(type, 800);
}

/* ── FINALE HEARTS EXPLOSION ─────────────────────── */
function finaleHeartBurst(){
  const emojis=['❤️','💕','💖','💗','💓','🌸','✨','💝'];
  for(let i=0;i<30;i++){
    setTimeout(()=>{
      const el=document.createElement('div');
      el.style.cssText=`
        position:fixed; z-index:9990; pointer-events:none;
        left:${20+Math.random()*60}%;
        top:${20+Math.random()*60}%;
        font-size:${1+Math.random()*2.5}rem;
        animation:burstHeart ${1+Math.random()*2}s ease forwards;
        --bx:${(Math.random()-0.5)*200}px;
        --by:${(Math.random()-0.5)*200}px;
      `;
      el.textContent=emojis[Math.floor(Math.random()*emojis.length)];
      document.body.appendChild(el);
      setTimeout(()=>el.remove(),3000);
    },i*100);
  }
}
const burstStyle=document.createElement('style');
burstStyle.textContent=`@keyframes burstHeart{0%{transform:translate(0,0) scale(0);opacity:1;}100%{transform:translate(var(--bx),var(--by)) scale(1.5);opacity:0;}}`;
document.head.appendChild(burstStyle);

/* ── GSAP / SCROLL ANIMATIONS ────────────────────── */
function initAnimations(){
  // AOS already initialized on DOMContentLoaded; refresh in case new elements appeared
  if(window.AOS){ AOS.refresh(); }

  // GSAP: finale section
  if(window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);

    const finaleSub   = document.querySelector('.finale-sub');
    const finaleTitle = document.querySelector('.finale-title');
    const finaleAmma  = document.querySelector('.finale-amma');
    const finaleHeart = document.querySelector('.finale-hearts');

    if(finaleTitle){
      ScrollTrigger.create({
        trigger:'#finale',
        start:'top 70%',
        onEnter:()=>{
          gsap.timeline()
            .to(finaleSub,    {opacity:1, y:0, duration:0.8, ease:'power3.out'}, 0)
            .to(finaleTitle,  {opacity:1, y:0, duration:1,   ease:'power3.out'}, 0.3)
            .to(finaleAmma,   {opacity:1, y:0, duration:0.8, ease:'power3.out'}, 0.7)
            .to(finaleHeart,  {opacity:1, scale:1, duration:0.6, ease:'back.out(2)'}, 1.1);
          setTimeout(finaleHeartBurst, 1200);
        }
      });

      gsap.set([finaleSub,finaleTitle,finaleAmma],{opacity:0,y:40});
      gsap.set(finaleHeart,{opacity:0,scale:0});
    }

    // Parallax on hero bg
    gsap.to('.ambient-1',{
      y:-60, ease:'none',
      scrollTrigger:{ trigger:'#hero', scrub:true }
    });
    gsap.to('.ambient-2',{
      y:40, ease:'none',
      scrollTrigger:{ trigger:'#hero', scrub:true }
    });
  }

  // Init music after load
  initMusic();

  // Typewriter for letter
  const letterObs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ startTypewriter(); letterObs.disconnect(); }});
  },{threshold:0.3});
  const tw = document.getElementById('typewriter');
  if(tw) letterObs.observe(tw.closest('#letter'));

  // Finale IntersectionObserver fallback (no GSAP)
  if(!window.gsap){
    const finObs = new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){
        document.querySelectorAll('.finale-sub,.finale-title,.finale-amma,.finale-hearts')
          .forEach((el,i)=>{ setTimeout(()=>{ el.style.opacity='1'; el.style.transform='none'; },i*300); });
        finaleHeartBurst();
        finObs.disconnect();
      }
    },{threshold:0.3});
    const fin=document.getElementById('finale');
    if(fin) finObs.observe(fin);
  }

  // Hero CTA scroll — already wired in DOMContentLoaded above, no-op here
}

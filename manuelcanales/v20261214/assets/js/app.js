(()=>{const decode=h=>{const k=parseInt(h.slice(0,2),16);let s='';for(let i=2;i<h.length;i+=2)s+=String.fromCharCode(parseInt(h.slice(i,i+2),16)^k);return s};document.querySelectorAll('[data-cfemail]').forEach(e=>{const address=decode(e.dataset.cfemail);e.textContent=address;const a=e.closest('a');if(a&&a.href.includes('/cdn-cgi/l/email-protection'))a.href='mailto:'+address;});})();
;

(() => {
  const root=document.documentElement;
  const body=document.body;
  const menu=document.getElementById('mainNav');
  const menuBtn=document.getElementById('menuToggle');
  const progress=document.getElementById('scrollProgress');
  const header=document.getElementById('siteHeader');
  const year=document.getElementById('year');
  if(year) year.textContent=new Date().getFullYear();

  const brandBtn=document.getElementById('brandMenu');
  const closeBtn=document.getElementById('menuClose');
  let opener=null;
  const setExpanded=open=>{[menuBtn,brandBtn].forEach(b=>b?.setAttribute('aria-expanded',String(open)));};
  const openMenu=e=>{if(menu.open)return;opener=e.currentTarget;menu.showModal();body.classList.add('menu-open');setExpanded(true);closeBtn.focus();};
  const closeMenu=()=>{if(menu.open){body.classList.remove('menu-open');menu.close();}};
  [menuBtn,brandBtn].forEach(b=>b?.addEventListener('click',openMenu));
  closeBtn.addEventListener('click',closeMenu);
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{closeMenu();}));
  menu.addEventListener('close',()=>{body.classList.remove('menu-open');setExpanded(false);if(opener?.getClientRects().length && getComputedStyle(opener).visibility!=='hidden')opener.focus({preventScroll:true});else brandBtn.focus({preventScroll:true});});

  const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;const p=max>0?(scrollY/max)*100:0;if(progress)progress.style.width=p+'%';header?.classList.toggle('is-compact',scrollY>72);};
  addEventListener('scroll',update,{passive:true});update();

  const revealObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');revealObs.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

  const sections=[...document.querySelectorAll('main section[id]')];
  const navLinks=[...document.querySelectorAll('.main-nav a[href^="#"]')];
  const spy=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>{const active=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('is-active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}),{rootMargin:'-35% 0px -55%',threshold:0});
  sections.forEach(s=>spy.observe(s));



  const hero=document.querySelector('.hero-v16');
  const heroModes=[...document.querySelectorAll('.hero-v16-mode')];
  const heroModeCopy=document.getElementById('heroModeCopy');
  const heroModeText={
    ux:'Ordenar información, definir jerarquías y reducir fricción para que la interfaz se sienta natural.',
    web:'Convertir decisiones visuales en páginas responsive, claras y sostenibles en su implementación.',
    brand:'Dar coherencia a identidad, lenguaje y presencia digital para que cada punto de contacto se sienta parte de la misma marca.'
  };
  let heroModeIndex=0,heroModeTimer;
  const setHeroMode=(index)=>{
    if(!heroModes.length)return;
    heroModeIndex=(index+heroModes.length)%heroModes.length;
    const btn=heroModes[heroModeIndex];
    heroModes.forEach((b,i)=>b.classList.toggle('is-active',i===heroModeIndex));
    if(heroModeCopy){heroModeCopy.classList.add('is-changing');setTimeout(()=>{heroModeCopy.textContent=heroModeText[btn.dataset.heroMode]||'';heroModeCopy.classList.remove('is-changing');},130);}
  };
  const startHeroModes=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||heroModes.length<2)return;clearInterval(heroModeTimer);heroModeTimer=setInterval(()=>setHeroMode(heroModeIndex+1),3400);};
  heroModes.forEach((btn,i)=>btn.addEventListener('click',()=>{setHeroMode(i);startHeroModes();}));
  startHeroModes();
  hero?.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--hx',(((e.clientX-r.left)/r.width)*100).toFixed(1)+'%');hero.style.setProperty('--hy',(((e.clientY-r.top)/r.height)*100).toFixed(1)+'%');});

  if(matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const portrait=document.getElementById('heroPortrait');
    portrait?.addEventListener('pointermove',e=>{
      const r=portrait.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      portrait.style.setProperty('--px',(x*7).toFixed(2)+'px');
      portrait.style.setProperty('--py',(y*5).toFixed(2)+'px');
    });
    portrait?.addEventListener('pointerleave',()=>{portrait.style.setProperty('--px','0px');portrait.style.setProperty('--py','0px');});
  }
})();

;

(()=>{
  const word=document.getElementById('heroWordV26');
  const visual=document.getElementById('heroVisualV26');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

  const words=[
    'ordena.',
    'prioriza.',
    'comunica.',
    'conecta.',
    'simplifica.',
    'convierte.',
    'vende.'
  ];

  let index=0;

  const swap=()=>{
    if(!word)return;
    word.classList.add('is-out');

    setTimeout(()=>{
      index=(index+1)%words.length;
      word.textContent=words[index];
      word.classList.remove('is-out');
      word.classList.add('is-in');

      requestAnimationFrame(()=>{
        requestAnimationFrame(()=>word.classList.remove('is-in'));
      });
    },reduced?0:230);
  };

  if(!reduced) setInterval(swap,3900);

  if(visual && matchMedia('(pointer:fine)').matches && !reduced){
    visual.addEventListener('pointermove',e=>{
      const r=visual.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;

      visual.style.setProperty('--hx',(x*2.8).toFixed(2)+'px');
      visual.style.setProperty('--hy',(y*2.2).toFixed(2)+'px');
    });

    visual.addEventListener('pointerleave',()=>{
      visual.style.setProperty('--hx','0px');
      visual.style.setProperty('--hy','0px');
    });
  }
})();

;

(()=>{
  const card=document.querySelector('.contact-card');
  const trigger=document.getElementById('canalesTrigger');
  const takeover=document.getElementById('canalesTakeover');
  if(!card||!trigger||!takeover)return;

  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  let closeTimer;

  const open=()=>{
    clearTimeout(closeTimer);
    card.classList.add('is-canales-active');
  };
  const close=()=>{
    clearTimeout(closeTimer);
    closeTimer=setTimeout(()=>card.classList.remove('is-canales-active'),70);
  };

  if(fine){
    trigger.addEventListener('pointerenter',open);
    card.addEventListener('pointerleave',close);
    takeover.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
  }

  trigger.addEventListener('focus',open);
  card.addEventListener('focusout',e=>{
    if(!card.contains(e.relatedTarget)) card.classList.remove('is-canales-active');
  });

  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') card.classList.remove('is-canales-active');
  });
})();

;
(()=>{const tab=document.querySelector('.mcq-canales-tab');const targets=[document.getElementById('contacto'),document.querySelector('.site-footer')].filter(Boolean);if(!tab||!('IntersectionObserver' in window))return;const active=new Set();const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)active.add(e.target);else active.delete(e.target);}tab.classList.toggle('is-away',active.size>0);},{threshold:0});targets.forEach(el=>observer.observe(el));})();
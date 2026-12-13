/* Voxlumedia homepage: progressive enhancement. Without this script, all content and links still work. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery = window.matchMedia('(max-width: 1023px)');

  /* Header: becomes solid after the top of the hero. */
  const header = document.querySelector('[data-header]');
  const setHeader = () => header && header.classList.toggle('is-solid', window.scrollY > 24);
  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });

  /* Desktop dropdowns: click/Enter/Space toggle, Escape closes, hover opens on fine pointers. */
  const menuItems = [...document.querySelectorAll('.nav-item.has-menu')];
  const closeAll = (except) => menuItems.forEach((item) => {
    if (item === except) return;
    item.classList.remove('is-open');
    item.querySelector('button').setAttribute('aria-expanded', 'false');
  });
  menuItems.forEach((item) => {
    const btn = item.querySelector('button');
    const open = (state) => {
      closeAll(item);
      item.classList.toggle('is-open', state);
      btn.setAttribute('aria-expanded', String(state));
    };
    btn.addEventListener('click', () => open(btn.getAttribute('aria-expanded') !== 'true'));
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let timer;
      item.addEventListener('mouseenter', () => { clearTimeout(timer); open(true); });
      item.addEventListener('mouseleave', () => { timer = setTimeout(() => open(false), 120); });
    }
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) open(false); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openItem = menuItems.find((i) => i.classList.contains('is-open'));
    if (openItem) { closeAll(); openItem.querySelector('button').focus(); }
    if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') { setMobile(false); mobileToggle.focus(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav-item.has-menu')) closeAll(); });

  /* Mobile menu. */
  const mobileToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const setMobile = (state) => {
    mobileToggle.setAttribute('aria-expanded', String(state));
    mobileToggle.querySelector('.sr-only').textContent = state ? 'Close menu' : 'Open menu';
    mobileMenu.hidden = !state;
    header.classList.toggle('is-solid', state || window.scrollY > 24);
    document.body.style.overflow = state ? 'hidden' : '';
  };
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => setMobile(mobileToggle.getAttribute('aria-expanded') !== 'true'));
    mobileMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMobile(false); });
    mobileQuery.addEventListener('change', (e) => { if (!e.matches) setMobile(false); });
  }

  /* Hero video: poster first; video attaches only when motion and data allow. */
  const media = document.querySelector('[data-hero-media]');
  const video = document.querySelector('[data-hero-video]');
  const toggle = document.querySelector('[data-video-toggle]');
  if (media && video && toggle) {
    const label = toggle.querySelector('.vt-label');
    const saveData = navigator.connection && navigator.connection.saveData === true;
    let userPaused = false;
    let inView = true;
    let loaded = false;

    const setToggle = (paused) => {
      toggle.setAttribute('aria-pressed', String(paused));
      label.textContent = paused ? 'Play video' : 'Pause video';
    };
    const load = () => {
      if (loaded) return;
      loaded = true;
      const canWebm = video.canPlayType('video/webm; codecs="vp9"');
      const src = mobileQuery.matches ? video.dataset.srcMobile : (canWebm ? video.dataset.srcWebm : video.dataset.srcDesktop);
      video.src = src;
      video.preload = 'auto';
    };
    const play = () => {
      if (userPaused || !inView || document.hidden) return;
      load();
      const p = video.play();
      if (p && p.catch) p.catch(() => { setToggle(true); });
    };
    video.addEventListener('playing', () => { media.classList.add('is-playing'); setToggle(false); });
    video.addEventListener('pause', () => { if (userPaused) setToggle(true); });
    video.addEventListener('error', () => { media.classList.remove('is-playing'); toggle.hidden = true; }, true);

    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      if (video.paused) { userPaused = false; play(); } else { userPaused = true; video.pause(); setToggle(true); }
    });

    const autoplayAllowed = !reduceMotionQuery.matches && !saveData;
    if (autoplayAllowed) play(); else { userPaused = true; setToggle(true); }

    reduceMotionQuery.addEventListener('change', (e) => { if (e.matches) { userPaused = true; video.pause(); setToggle(true); } });
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) play(); else if (!video.paused) video.pause();
    }, { threshold: 0.15 }).observe(media);
    document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); else play(); });
  }

  /* Reveal on scroll with a capped stagger per group. */
  const reveals = [...document.querySelectorAll('.reveal')];
  if (!('IntersectionObserver' in window) || reduceMotionQuery.matches) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const groups = new Map();
    reveals.forEach((el) => {
      const parent = el.parentElement;
      const i = groups.get(parent) || 0;
      groups.set(parent, i + 1);
      el.style.setProperty('--d', `${Math.min(i, 5) * 70}ms`);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  }

  /* How we work: highlight the step nearest the viewport centre and fill the progress line. */
  const process = document.querySelector('[data-process]');
  if (process) {
    const steps = [...process.querySelectorAll('[data-step]')];
    const fill = process.querySelector('[data-process-fill]');
    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = process.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.75 - rect.top) / (rect.height * 0.9)));
      if (fill) fill.style.setProperty('--progress', reduceMotionQuery.matches ? 1 : progress.toFixed(3));
      const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
      steps.forEach((s, i) => s.classList.toggle('is-active', progress > 0 && i <= active));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }
})();

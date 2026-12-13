/* WordPress build: adds the icon sprite the widget leaves out. */
(function () { var h = document.querySelector('.vxl-home');
  if (h && !document.getElementById('i-arrow')) h.insertAdjacentHTML('afterbegin', "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"display:none\" aria-hidden=\"true\"><symbol id=\"i-behance\" viewBox=\"0 -448 576 512\"><path transform=\"scale(1,-1)\" d=\"M232 210.8c43.5996 -12.2998 64.7002 -45.2002 64.7002 -89.7002c0 -72 -60.5 -102.899 -124.9 -102.899h-171.8v354.399h167.1c60.7002 0 113.301 -17.1992 113.301 -87.7998c0 -35.7998 -16.6006 -58.7998 -48.4004 -74zM77.9004 312.1v-82.6992h79 c27.7998 0 47.5 12.0996 47.5 42.1992c0 32.6006 -25.3008 40.5 -53.4004 40.5h-73.0996zM161.2 78.4004c31.7002 0 57.5996 11.1992 57.5996 47c0 36.2998 -21.7002 50.5996 -56 50.5996h-84.8994v-97.5996h83.2998zM519.7 319.1h-143.7v34.9004h143.7v-34.9004zM576 142.8 c0 -4.5 -0.299805 -9 -0.599609 -13.2002h-185.101c0 -41.0996 21.7002 -65.2998 63 -65.2998c21.4004 0 49 11.6006 55.7002 33.5h62.2002c-19.1006 -58.7002 -58.7998 -86.2998 -120.101 -86.2998c-81 0 -131.3 54.7998 -131.3 134.7c0 77 53.1006 135.8 131.3 135.8 c80.5 0 124.9 -63.2998 124.9 -139.2zM390.4 174h114.699c-3 34 -20.7998 54.7998 -56.1992 54.7998c-33.8008 0 -56.2002 -21.0996 -58.5 -54.7998z\"/></symbol><symbol id=\"i-facebook-f\" viewBox=\"0 -448 320 512\"><path transform=\"scale(1,-1)\" d=\"M279.14 160h-74.6895v-224h-100.17v224h-81.3906v92.6602h81.3906v70.6201c0 80.3398 47.8594 124.72 121.08 124.72c35.0693 0 71.75 -6.25977 71.75 -6.25977v-78.8906h-40.4199c-39.8203 0 -52.2402 -24.71 -52.2402 -50.0596v-60.1299h88.9102z\"/></symbol><symbol id=\"i-instagram\" viewBox=\"0 -448 448 512\"><path transform=\"scale(1,-1)\" d=\"M224.1 307c63.6006 0 114.9 -51.2998 114.9 -114.9c0 -63.5996 -51.2998 -114.899 -114.9 -114.899c-63.5996 0 -114.899 51.2998 -114.899 114.899c0 63.6006 51.2998 114.9 114.899 114.9zM224.1 117.4c41.1006 0 74.7002 33.5 74.7002 74.6992 c0 41.2002 -33.5 74.7002 -74.7002 74.7002c-41.1992 0 -74.6992 -33.5 -74.6992 -74.7002c0 -41.1992 33.5996 -74.6992 74.6992 -74.6992zM370.5 311.7c0 -14.9004 -12 -26.7998 -26.7998 -26.7998c-14.9004 0 -26.7998 12 -26.7998 26.7998s12 26.7998 26.7998 26.7998 s26.7998 -12 26.7998 -26.7998zM446.6 284.5c2.10059 -37 2.10059 -147.8 0 -184.8c-1.7998 -35.9004 -10 -67.7002 -36.1992 -93.9004c-26.2002 -26.2998 -58 -34.5 -93.9004 -36.2002c-37 -2.09961 -147.9 -2.09961 -184.9 0 c-35.8994 1.80078 -67.5996 10 -93.8994 36.2002s-34.5 58 -36.2002 93.9004c-2.09961 37 -2.09961 147.899 0 184.899c1.7998 35.9004 9.90039 67.7002 36.2002 93.9004s58.0996 34.4004 93.8994 36.0996c37 2.10059 147.9 2.10059 184.9 0 c35.9004 -1.7998 67.7002 -10 93.9004 -36.1992c26.2998 -26.2002 34.5 -58 36.1992 -93.9004zM398.8 60c11.7002 29.4004 9 99.5 9 132.1c0 32.6006 2.7002 102.601 -9 132.101c-7.89941 19.7002 -23 34.7998 -42.5996 42.5996c-29.4004 11.6006 -99.5 9 -132.101 9 c-32.5996 0 -102.6 2.7002 -132.1 -9c-19.7002 -7.89941 -34.7998 -23 -42.5996 -42.5996c-11.6006 -29.4004 -9 -99.5 -9 -132.101c0 -32.5996 -2.7002 -102.6 9 -132.1c7.89941 -19.7002 23 -34.7998 42.5996 -42.5996c29.4004 -11.6006 99.5 -9 132.1 -9 c32.6006 0 102.601 -2.7002 132.101 9c19.7002 7.89941 34.7998 23 42.5996 42.5996z\"/></symbol><symbol id=\"i-linkedin-in\" viewBox=\"0 -448 448 512\"><path transform=\"scale(1,-1)\" d=\"M100.28 0h-92.8799v299.1h92.8799v-299.1zM53.79 339.9c-29.7002 0 -53.79 24.5996 -53.79 54.2998c0 29.6875 24.1025 53.79 53.79 53.79s53.79 -24.1025 53.79 -53.79c0 -29.7002 -24.0996 -54.2998 -53.79 -54.2998zM447.9 0h-92.6807v145.6 c0 34.7002 -0.700195 79.2002 -48.29 79.2002c-48.29 0 -55.6895 -37.7002 -55.6895 -76.7002v-148.1h-92.7803v299.1h89.0801v-40.7998h1.2998c12.4004 23.5 42.6904 48.2998 87.8799 48.2998c94 0 111.28 -61.8994 111.28 -142.3v-164.3h-0.0996094z\"/></symbol><symbol id=\"i-threads\" viewBox=\"0 -448 448 512\"><path transform=\"scale(1,-1)\" d=\"M332 212c2-1 4-2 6-2 29-15 50-36 62-62 15-36 17-96-31-143-36-36-80-53-142-53h-1c-70 0-124 24-160 70-32 41-49 98-50 170v0 0c1 72 18 129 50 170 36 46 90 70 160 70h1c70 0 125-24 162-70 18-23 32-50 41-82l-41-10c-7 25-18 47-32 65-29 36-73 54-130 55-57-1-101-19-129-55-26-33-39-81-40-143 1-62 14-110 40-143 28-36 72-54 129-55 51 1 85 13 113 41 32 32 32 72 22 96-7 14-17 26-32 35-4-27-12-48-25-65-17-22-41-33-73-35-23-1-46 4-64 16-20 14-33 35-34 59-2 48 36 83 95 87 21 1 41 0 60-3-3 15-8 26-15 35-10 12-26 18-46 18h-1c-17 0-39-5-53-27l-35 24c20 29 51 45 88 45h1c63 0 100-39 104-108l-1 0z m-156-68c1-26 28-37 54-36 26 2 55 12 60 73-14 3-28 5-44 5-5 0-9 0-14-1-43-2-57-23-56-41l0 0z\"/></symbol><symbol id=\"i-tiktok\" viewBox=\"0 -448 448 512\"><path transform=\"scale(1,-1)\" d=\"M448 238.09h-0.512695c-45.5098 0 -87.8428 14.6162 -122.257 39.25v-178.72c-0.0332031 -89.6855 -72.8574 -162.489 -162.551 -162.489c-89.7139 0 -162.55 72.8359 -162.55 162.55s72.8359 162.55 162.55 162.55c7.62891 0 14.9697 -0.521484 22.3203 -1.54004 v-89.8906c-7.06836 2.22363 -14.5889 3.42285 -22.3877 3.42285c-41.1836 0 -74.6201 -33.4365 -74.6201 -74.6201c0 -41.1846 33.4365 -74.6201 74.6201 -74.6201c41.1846 0 74.6182 33.4541 74.6182 74.6377v349.38h88 c-0.00292969 -0.337891 -0.00488281 -0.676758 -0.00488281 -1.01562c0 -7.25977 0.638672 -14.2441 1.86426 -21.1543v0c6.28613 -33.5771 26.1982 -62.3613 53.9102 -80.2197c19.1787 -12.6816 42.1592 -20.0674 66.8506 -20.0674 c0.00878906 0 0.140625 -0.0732422 0.149414 -0.0732422v-87.3799z\"/></symbol><symbol id=\"i-youtube\" viewBox=\"0 -448 576 512\"><path transform=\"scale(1,-1)\" d=\"M549.655 323.917c11.4121 -42.8672 11.4121 -132.305 11.4121 -132.305s0 -89.4385 -11.4121 -132.306c-6.28125 -23.6494 -24.7871 -41.5 -48.2842 -47.8203c-42.5908 -11.4863 -213.371 -11.4863 -213.371 -11.4863s-170.78 0 -213.371 11.4863 c-23.4971 6.32031 -42.0029 24.1709 -48.2842 47.8203c-11.4121 42.8672 -11.4121 132.306 -11.4121 132.306s0 89.4375 11.4121 132.305c6.28125 23.6504 24.7871 42.2754 48.2842 48.5967c42.5908 11.4863 213.371 11.4863 213.371 11.4863s170.781 0 213.371 -11.4863 c23.4971 -6.32031 42.0029 -24.9463 48.2842 -48.5967zM232.145 110.409l142.739 81.2012l-142.739 81.2051v-162.406z\"/></symbol><symbol id=\"i-arrow\" viewBox=\"0 0 16 16\"><path d=\"M4 12 12 4M5.5 4H12v6.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol><symbol id=\"i-pause\" viewBox=\"0 0 16 16\"><path fill=\"currentColor\" d=\"M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z\"/></symbol><symbol id=\"i-play\" viewBox=\"0 0 16 16\"><path fill=\"currentColor\" d=\"M4.5 2.2 13.5 8l-9 5.8z\"/></symbol><symbol id=\"i-close\" viewBox=\"0 0 16 16\"><path d=\"m4 4 8 8M12 4l-8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></symbol><symbol id=\"i-chat\" viewBox=\"0 0 16 16\"><path d=\"M2.5 7.6c0-2.8 2.4-4.6 5.5-4.6s5.5 1.8 5.5 4.6-2.4 4.6-5.5 4.6c-.6 0-1.2-.1-1.8-.2L3.3 13.4l.6-2.6C3 10 2.5 8.9 2.5 7.6Z\" fill=\"currentColor\"/></symbol><symbol id=\"i-send\" viewBox=\"0 0 16 16\"><path d=\"M14 2 7 9M14 2l-4.5 12L7 9 2 6.5 14 2Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></symbol></svg>"); })();
/* Voxlumedia homepage: progressive enhancement. Without this script, all content and links still work
   (the hero shows a still poster and the loader never appears). */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery = window.matchMedia('(max-width: 1080px)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- Buttons: add the hidden label copy and second arrow used by the hover animation. ---------- */
  document.querySelectorAll('.btn').forEach((btn) => {
    const label = btn.querySelector('.btn-label');
    // Only when home.css has loaded (it clips the label); otherwise the copy would show as repeated text.
    if (!label || label.children.length !== 1 || getComputedStyle(label).overflow !== 'hidden') return;
    const copy = label.firstElementChild.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    label.appendChild(copy);
    const icon = btn.querySelector('.btn-icon');
    if (icon && icon.children.length === 1) icon.appendChild(icon.firstElementChild.cloneNode(true));
    btn.classList.add('is-anim');
  });

  /* ---------- Header: solid once the hero has scrolled past. ---------- */
  const header = document.querySelector('[data-header]');
  const hero = document.querySelector('[data-hero]');
  const setHeader = () => {
    if (!header) return;
    const limit = hero ? hero.offsetTop + hero.offsetHeight - (header.offsetHeight || 72) : 24;
    header.classList.toggle('is-solid', window.scrollY > limit || header.classList.contains('menu-open'));
  };
  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });
  window.addEventListener('resize', setHeader);

  /* ---------- Desktop dropdowns ---------- */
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

  /* ---------- Mobile menu ---------- */
  const mobileToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const setMobile = (state) => {
    mobileToggle.setAttribute('aria-expanded', String(state));
    mobileToggle.querySelector('.sr-only').textContent = state ? 'Close menu' : 'Open menu';
    mobileMenu.hidden = !state;
    header.classList.toggle('menu-open', state);
    setHeader();
    document.body.style.overflow = state ? 'hidden' : '';
  };
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => setMobile(mobileToggle.getAttribute('aria-expanded') !== 'true'));
    mobileMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMobile(false); });
    mobileQuery.addEventListener('change', (e) => { if (!e.matches) setMobile(false); });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openItem = menuItems.find((i) => i.classList.contains('is-open'));
    if (openItem) { closeAll(); openItem.querySelector('button').focus(); }
    if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') { setMobile(false); mobileToggle.focus(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav-item.has-menu')) closeAll(); });

  /* ---------- Loader + hero intro ---------- */
  const loader = document.querySelector('[data-loader]');
  const countEl = document.querySelector('[data-loader-count]');
  const barEl = document.querySelector('[data-loader-bar]');
  let introDone = false;
  const finishIntro = () => {
    if (introDone) return;
    introDone = true;
    if (countEl) countEl.textContent = '100';
    if (barEl) barEl.style.setProperty('--p', 1);
    setTimeout(() => root.classList.add('is-loaded'), reduceMotionQuery.matches ? 0 : 250);
    if (!reduceMotionQuery.matches) setTimeout(() => heroWord.shine(), 1500);   // once the headline has risen in
  };

  /* ---------- Hero headline: liquid morph between Design / Build / Grow ----------
     Two copies of the word blur into each other; an SVG threshold filter turns the blur
     into a liquid edge. A change always finishes, then catches up with the latest word.
     When the word settles, a light sweeps across the letters (see .morph-shine in home.css). */
  const morphEl = document.querySelector('[data-morph]');
  const heroWord = (() => {
    if (!morphEl) return { set: () => {}, shine: () => {} };
    const words = morphEl.dataset.words.split('|');
    const ink = morphEl.querySelector('.morph-ink');
    const [a, b] = ink.querySelectorAll('.morph-word');
    const shineCopies = morphEl.querySelectorAll('.morph-shine > span > span');
    const shine = () => {
      shineCopies.forEach((el) => { el.textContent = words[shown]; });
      morphEl.classList.remove('is-shining');
      void morphEl.offsetWidth;                       // restart the animation
      morphEl.classList.add('is-shining');
    };
    const DUR = 750;
    let shown = 0;
    let wanted = 0;
    let running = false;
    const blur = (f) => (f <= 0 ? 100 : Math.min(8 / f - 8, 100));
    const run = () => {
      if (running || wanted === shown) return;
      running = true;
      const to = wanted;
      a.textContent = words[shown];
      b.textContent = words[to];
      morphEl.classList.remove('is-shining');
      ink.classList.add('is-morphing');
      const t0 = performance.now();
      const step = (now) => {
        const t = clamp((now - t0) / DUR, 0, 1);
        const f = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        b.style.filter = `blur(${blur(f)}px)`;
        b.style.opacity = `${Math.pow(f, 0.4) * 100}%`;
        a.style.filter = `blur(${blur(1 - f)}px)`;
        a.style.opacity = `${Math.pow(1 - f, 0.4) * 100}%`;
        if (t < 1) { requestAnimationFrame(step); return; }
        a.textContent = words[to];
        b.textContent = '';
        a.style.filter = ''; a.style.opacity = ''; b.style.filter = ''; b.style.opacity = '';
        ink.classList.remove('is-morphing');
        shown = to;
        running = false;
        if (wanted === shown) shine(); else run();
      };
      requestAnimationFrame(step);
    };
    return {
      shine,
      set(i, instant) {
        wanted = clamp(i, 0, words.length - 1);
        if (instant && !running) { shown = wanted; a.textContent = words[shown]; return; }
        run();
      },
    };
  })();
  /* Scroll share of each word inside the hero (the text fades out after 80 %). */
  const wordFor = (p) => (p < 0.27 ? 0 : p < 0.54 ? 1 : 2);

  /* ---------- Hero: scroll turns the mascot (image sequence on a canvas) ---------- */
  const canvas = document.querySelector('[data-hero-canvas]');
  const poster = document.querySelector('.hero-poster');
  const progressEl = document.querySelector('[data-hero-progress]');
  const degEl = document.querySelector('[data-hero-deg]');
  const fades = [...document.querySelectorAll('.hero-left, .hero-right')];

  if (!hero || !canvas || reduceMotionQuery.matches || !canvas.getContext) {
    finishIntro();
  } else {
    const ctx = canvas.getContext('2d', { alpha: false });
    const count = Number(canvas.dataset.frameCount) || 120;
    const small = window.innerWidth < 1024 || (navigator.connection && navigator.connection.saveData === true);
    const base = small ? canvas.dataset.framesMobile : canvas.dataset.framesDesktop;
    const frames = new Array(count);
    const loaded = new Array(count).fill(false);
    const BG = '#010b24';
    let current = -1;
    let target = 0;
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let raf = 0;

    /* Load order: first frame, then coarse to fine, so any scroll position has a near frame early. */
    const order = [];
    const seen = new Set();
    [count, 8, 4, 2, 1].forEach((step) => {
      for (let i = 0; i < count; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
    });
    const essential = order.filter((i) => i % 8 === 0);   // 15 frames gate the loader

    let essentialDone = 0;
    let shown = 0;
    const started = performance.now();
    const tickCounter = () => {
      if (introDone) return;
      const goal = Math.round((essentialDone / essential.length) * 100);
      shown += Math.max(1, Math.round((goal - shown) * 0.18));
      shown = Math.min(shown, goal);
      if (countEl) countEl.textContent = String(shown).padStart(2, '0');
      if (barEl) barEl.style.setProperty('--p', (shown / 100).toFixed(3));
      if (shown >= 100 && performance.now() - started > 700) { finishIntro(); return; }
      requestAnimationFrame(tickCounter);
    };
    requestAnimationFrame(tickCounter);
    setTimeout(finishIntro, 3500);                          // never hold the page longer than this

    const nearestLoaded = (i) => {
      for (let d = 0; d < count; d += 1) {
        const a = (i + d) % count;
        const b = (i - d + count) % count;
        if (loaded[a]) return a;
        if (loaded[b]) return b;
      }
      return -1;
    };

    /* Fit: on wide screens the frame fills ~94% of the height, sitting on the bottom edge.
       On portrait screens it is cropped to the body (about 1.8x the width) and placed below the headline. */
    const layout = () => {
      const iw = 1280;
      const ih = 720;
      let dh;
      let dw;
      let dy;
      if (cw / ch >= 1) {
        dh = ch * 0.94;
        dw = dh * (iw / ih);
        dy = ch - dh;
      } else {
        dw = cw * 1.8;
        dh = dw * (ih / iw);
        if (dh > ch * 0.55) { dh = ch * 0.55; dw = dh * (iw / ih); }
        dy = ch * 0.6 - dh / 2;
      }
      return { dx: (cw - dw) / 2, dy, dw, dh };
    };

    const feather = (r) => {
      const fx = r.dw * 0.1;
      const ft = r.dh * 0.1;
      const fb = r.dh * 0.16;
      const edge = (x0, y0, x1, y1, x, y, w, h) => {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, BG);
        g.addColorStop(1, 'rgba(1, 11, 36, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, w, h);
      };
      if (r.dx > -fx) edge(r.dx, 0, r.dx + fx, 0, r.dx, r.dy, fx, r.dh);
      if (r.dx + r.dw < cw + fx) edge(r.dx + r.dw, 0, r.dx + r.dw - fx, 0, r.dx + r.dw - fx, r.dy, fx, r.dh);
      if (r.dy > -ft) edge(0, r.dy, 0, r.dy + ft, r.dx, r.dy, r.dw, ft);
      if (r.dy + r.dh < ch) edge(0, r.dy + r.dh, 0, r.dy + r.dh - fb, r.dx, r.dy + r.dh - fb, r.dw, fb);
    };

    const draw = (force) => {
      const idx = nearestLoaded(target);
      if (idx < 0 || (idx === current && !force)) return;
      current = idx;
      const r = layout();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(frames[idx], r.dx, r.dy, r.dw, r.dh);
      feather(r);
      if (!canvas.classList.contains('is-ready')) {
        canvas.classList.add('is-ready');
        if (poster) poster.classList.add('is-hidden');
      }
    };

    const resize = () => {
      const stage = canvas.parentElement;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = stage.clientWidth;
      ch = stage.clientHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      draw(true);
    };

    const update = () => {
      raf = 0;
      const total = hero.offsetHeight - (canvas.parentElement.clientHeight || window.innerHeight);
      const p = total > 0 ? clamp(-hero.getBoundingClientRect().top / total, 0, 1) : 0;
      target = Math.min(count - 1, Math.round(p * (count - 1)));
      draw(false);
      if (progressEl) progressEl.style.setProperty('--p', p.toFixed(3));
      if (degEl) degEl.textContent = `${String(Math.round(p * 360)).padStart(3, '0')}°`;
      heroWord.set(wordFor(p), !introDone);
      const fade = clamp(1 - (p - 0.8) / 0.15, 0, 1);
      fades.forEach((el) => { el.style.opacity = introDone ? fade.toFixed(3) : ''; el.style.visibility = fade === 0 ? 'hidden' : ''; });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    let next = 0;
    const loadNext = () => {
      if (next >= order.length) return;
      const i = order[next];
      next += 1;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        frames[i] = img;
        loaded[i] = true;
        if (i % 8 === 0) essentialDone += 1;
        if (i === 0 || Math.abs(i - target) <= 4) draw(true);
        loadNext();
      };
      img.onerror = () => { if (i % 8 === 0) essentialDone += 1; loadNext(); };
      img.src = `${base}${String(i).padStart(3, '0')}.webp`;
    };
    for (let k = 0; k < 6; k += 1) loadNext();               // six requests in flight

    resize();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { resize(); onScroll(); });
    reduceMotionQuery.addEventListener('change', (e) => { if (e.matches) window.location.reload(); });
  }

  /* ---------- Reveal on scroll ---------- */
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

  /* ---------- Clients: two drifting logo rows ----------
     Rows drift in opposite directions, speed up with the scroll and turn when the page scrolls up,
     ease to a stop under the mouse, and can be dragged or swiped (with a little inertia).
     The Pause button stops the drift for anyone who prefers still content (WCAG 2.2.2).
     Reduced motion: nothing moves; the static grid from the CSS stays. */
  const clients = document.querySelector('[data-clients]');
  if (clients && !reduceMotionQuery.matches) {
    clients.classList.add('is-live');
    const rows = [...clients.querySelectorAll('.clients-row')].map((row) => ({
      row, track: row.querySelector('.clients-track'), list: row.querySelector('.clients-list'),
      dir: Number(row.dataset.dir) || -1, x: 0, v: 0, w: 1, hover: false, drag: null,
    }));
    const toggle = clients.querySelector('[data-clients-toggle]');
    const BASE = 32;                     // px per second at rest
    let paused = false; let boost = 0; let turn = 1; let lastY = window.scrollY; let last = 0; let raf = 0; let inView = false;

    const fill = () => {                 // clone each list until the row can loop without a gap
      rows.forEach((r) => {
        r.track.querySelectorAll('.clients-list[aria-hidden]').forEach((n) => n.remove());
        r.w = r.list.getBoundingClientRect().width || 1;
        const copies = Math.max(1, Math.ceil((r.row.clientWidth * 2) / r.w));
        for (let i = 0; i < copies; i += 1) {
          const c = r.list.cloneNode(true);
          c.setAttribute('aria-hidden', 'true');
          r.track.append(c);
        }
      });
    };

    const frame = (t) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      boost *= Math.pow(0.05, dt);       // scroll boost fades out within about a second
      rows.forEach((r) => {
        if (!r.drag) {
          const target = (paused || r.hover) ? 0 : (BASE + boost) * r.dir * turn;
          r.v += (target - r.v) * Math.min(1, dt * 3.5);
          if (!target && Math.abs(r.v) < 1.5) r.v = 0;   // settle fully instead of creeping
          r.x += r.v * dt;
        }
        const o = ((r.x % r.w) + r.w) % r.w;
        r.track.style.transform = `translate3d(${(o - r.w).toFixed(2)}px,0,0)`;
      });
      raf = inView ? requestAnimationFrame(frame) : 0;
    };
    const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

    new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) start(); }).observe(clients);

    window.addEventListener('scroll', () => {
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      if (!inView || !dy) return;
      turn = dy > 0 ? 1 : -1;
      boost = Math.min(420, boost + Math.abs(dy) * 3);
    }, { passive: true });

    const clearActive = () => clients.querySelectorAll('.client.is-active').forEach((n) => n.classList.remove('is-active'));
    rows.forEach((r) => {
      r.row.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') r.hover = true; });
      r.row.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') r.hover = false; });
      r.row.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        r.drag = { start: e.clientX, x: e.clientX, t: performance.now(), moved: false, id: e.pointerId };
      });
      r.row.addEventListener('pointermove', (e) => {
        const d = r.drag; if (!d || e.pointerId !== d.id) return;
        const dx = e.clientX - d.x; const now = performance.now();
        if (!d.moved && Math.abs(e.clientX - d.start) > 6) { d.moved = true; r.row.setPointerCapture(e.pointerId); r.row.classList.add('is-dragging'); }
        if (d.moved) { r.x += dx; r.v = dx / Math.max(0.008, (now - d.t) / 1000); }
        d.x = e.clientX; d.t = now;
      });
      const end = (e) => {
        const d = r.drag; if (!d || e.pointerId !== d.id) return;
        r.drag = null; r.row.classList.remove('is-dragging');
        r.v = Math.max(-1400, Math.min(1400, r.v));   // let go: glide, then ease back to the drift
        if (!d.moved && e.type === 'pointerup' && e.pointerType !== 'mouse') {   // tap on touch: show that client's name
          const item = e.target.closest('.client'); const was = item && item.classList.contains('is-active');
          clearActive(); if (item && !was) item.classList.add('is-active');
        }
      };
      r.row.addEventListener('pointerup', end);
      r.row.addEventListener('pointercancel', end);
    });
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.clients-row')) clearActive(); });

    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        paused = !paused;
        toggle.querySelector('span').textContent = paused ? 'Play' : 'Pause';
        toggle.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
      });
    }

    let rt = 0;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fill, 150); });
    fill();
  }

  /* ---------- How we work: progress line and active steps ---------- */
  const process = document.querySelector('[data-process]');
  if (process) {
    const steps = [...process.querySelectorAll('[data-step]')];
    const fill = process.querySelector('[data-process-fill]');
    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = process.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = clamp((vh * 0.75 - rect.top) / (rect.height * 0.9), 0, 1);
      if (fill) fill.style.setProperty('--progress', reduceMotionQuery.matches ? 1 : progress.toFixed(3));
      const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
      steps.forEach((s, i) => s.classList.toggle('is-active', progress > 0 && i <= active));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }
  /* ---------- Messages agent ----------
     A static site cannot receive messages, so sending opens the visitor's own text or email app
     with the message filled in. The greeting appears once per visit: after 5 s on wide screens,
     or once the visitor has scrolled past the hero on phones and tablets. */
  const chat = document.querySelector('[data-chat]');
  if (chat) {
    const PHONE = '+15715260060';
    const EMAIL = 'sales@voxlumedia.com';
    const toggle = chat.querySelector('[data-chat-toggle]');
    const toggleLabel = chat.querySelector('[data-chat-toggle-label]');
    const form = chat.querySelector('[data-chat-form]');
    const text = form.querySelector('textarea');
    const nameInput = form.querySelector('input[name="name"]');
    const error = chat.querySelector('[data-chat-error]');
    const echo = chat.querySelector('[data-chat-echo]');
    const note = chat.querySelector('[data-chat-note]');
    const body = chat.querySelector('[data-chat-body]');
    const store = {
      get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
      set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } },
    };
    chat.hidden = false;

    const showTeaser = () => {
      if (store.get('vx-chat-seen') || chat.classList.contains('is-open')) return;
      chat.classList.add('has-teaser');
    };
    const hideTeaser = () => { chat.classList.remove('has-teaser'); store.set('vx-chat-seen', '1'); };

    const setOpen = (state, focusBack) => {
      chat.classList.toggle('is-open', state);
      toggle.setAttribute('aria-expanded', String(state));
      toggleLabel.textContent = state ? 'Close messages' : 'Open messages';
      if (state) {
        hideTeaser();
        setTimeout(() => text.focus({ preventScroll: true }), 120);
      } else if (focusBack) {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => setOpen(!chat.classList.contains('is-open')));
    chat.querySelector('[data-chat-open]').addEventListener('click', () => setOpen(true));
    chat.querySelector('[data-chat-close]').addEventListener('click', () => setOpen(false, true));
    chat.querySelector('[data-chat-dismiss]').addEventListener('click', () => { hideTeaser(); toggle.focus(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chat.classList.contains('is-open')) setOpen(false, true);
    });
    if (mobileToggle) mobileToggle.addEventListener('click', () => setOpen(false));

    chat.querySelectorAll('[data-chat-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const topic = chip.textContent.trim();
        text.value = text.value.trim() ? `${text.value.trim()}\n${topic}` : `${topic}. `;
        chip.setAttribute('aria-pressed', 'true');
        text.focus();
        text.setSelectionRange(text.value.length, text.value.length);
      });
    });
    text.addEventListener('input', () => { if (text.value.trim()) { error.hidden = true; text.removeAttribute('aria-invalid'); } });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = text.value.trim();
      if (!message) {
        error.hidden = false;
        text.setAttribute('aria-invalid', 'true');
        text.focus();
        return;
      }
      const via = (e.submitter && e.submitter.value) || 'email';
      const who = nameInput.value.trim();
      const full = `Hi Voxlumedia${who ? `, this is ${who}` : ''}. ${message}`;
      echo.textContent = message;
      echo.hidden = false;
      note.textContent = via === 'sms'
        ? `Your text app should open with this message to +1 571-526-0060. If nothing opened, email ${EMAIL}.`
        : `Your email app should open with this message to ${EMAIL}. If nothing opened, text or call +1 571-526-0060.`;
      note.hidden = false;
      body.scrollTop = body.scrollHeight;
      const url = via === 'sms'
        ? `sms:${PHONE}?&body=${encodeURIComponent(full)}`
        : `mailto:${EMAIL}?subject=${encodeURIComponent('Website message')}&body=${encodeURIComponent(full)}`;
      window.location.href = url;
    });

    if (!store.get('vx-chat-seen')) {
      const wide = window.matchMedia('(min-width: 1081px) and (orientation: landscape)');
      if (wide.matches) {
        setTimeout(showTeaser, 5000);
      } else {
        const onPast = () => {
          if (!hero || window.scrollY > hero.offsetTop + hero.offsetHeight - window.innerHeight * 0.5) {
            window.removeEventListener('scroll', onPast);
            setTimeout(showTeaser, 600);
          }
        };
        window.addEventListener('scroll', onPast, { passive: true });
        onPast();
      }
    }
  }
})();

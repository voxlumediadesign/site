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

(() => {
  'use strict';

  /* ─── Referências DOM ─────────────────────────────────── */
  const entrance    = document.querySelector('.entrance');
  const scene       = document.querySelector('.entrance__scene');
  const glow        = document.querySelector('.entrance__glow');
  const enterBtn    = document.getElementById('enter-cantina');
  const particles   = document.getElementById('particles');
  const ambCanvas   = document.getElementById('ambient-canvas');
  const eyebrow     = document.querySelector('.entrance__eyebrow');
  const leafOne     = document.querySelector('.entrance__leaf--one');
  const leafTwo     = document.querySelector('.entrance__leaf--two');
  const doorLeft    = document.querySelector('.door--left');
  const doorRight   = document.querySelector('.door--right');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let running       = false;
  let rafId         = null;
  let mouseX        = 0;   // -1 … +1
  let mouseY        = 0;
  let smoothX       = 0;
  let smoothY       = 0;

  /* ─── 1. SAUDAÇÃO DINÂMICA POR HORÁRIO ───────────────── */
  function applyGreeting() {
    if (!eyebrow) return;
    const h = new Date().getHours();
    if (h >= 5 && h < 12)       eyebrow.textContent = 'Buongiorno! A cantina está pronta para você.';
    else if (h >= 12 && h < 18) eyebrow.textContent = 'Buon pomeriggio! A mesa já está posta.';
    else                         eyebrow.textContent = 'Buonasera! A cantina espera por você.';
  }

  /* ─── 2. PARALAXE DE MOUSE / GIROSCÓPIO ──────────────── */
  function onMouseMove(e) {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  function onDeviceOrientation(e) {
    if (e.gamma == null || e.beta == null) return;
    mouseX = Math.max(-1, Math.min(1, e.gamma / 25));
    mouseY = Math.max(-1, Math.min(1, (e.beta - 30) / 30));
  }

  function applyParallax() {
    const ease = 0.06;
    smoothX += (mouseX - smoothX) * ease;
    smoothY += (mouseY - smoothY) * ease;

    if (scene) {
      scene.style.transform =
        `translate(${smoothX * -14}px, ${smoothY * -10}px) scale(1.06)`;
    }
    if (glow) {
      glow.style.transform =
        `translate(calc(-50% + ${smoothX * 28}px), calc(-50% + ${smoothY * 20}px))`;
    }
    if (leafOne) {
      leafOne.style.transform =
        `rotate(${35 + smoothX * 8}deg) rotateX(${smoothY * 12}deg) translateY(${smoothY * 18}px)`;
    }
    if (leafTwo) {
      leafTwo.style.transform =
        `rotate(${215 + smoothX * -8}deg) rotateX(${smoothY * -12}deg) translateY(${smoothY * -18}px)`;
    }
  }

  /* ─── 3. PARTÍCULAS AMBIENTE (canvas) ────────────────── */
  let ctx, W, H;
  const SPARKS = [];
  const SPARK_COUNT = 38;

  const COLORS = ['#f8d77f', '#fff4d5', '#d7a63f', '#ffe9a0', '#ffffff'];

  function resizeCanvas() {
    if (!ambCanvas) return;
    W = ambCanvas.width  = window.innerWidth;
    H = ambCanvas.height = window.innerHeight;
  }

  function createSpark(forced = false) {
    const side = Math.random();
    return {
      x:     side < 0.5
               ? window.innerWidth  * (0.3 + Math.random() * 0.4)
               : window.innerWidth  * (0.1 + Math.random() * 0.8),
      y:     forced
               ? window.innerHeight * (0.5 + Math.random() * 0.5)
               : window.innerHeight * (0.4 + Math.random() * 0.6),
      vx:    (Math.random() - 0.5) * 0.55,
      vy:    -(0.35 + Math.random() * 0.65),
      alpha: 0,
      size:  1 + Math.random() * 2.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life:  0,
      maxLife: 120 + Math.random() * 160,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.018 + Math.random() * 0.025,
    };
  }

  function initSparks() {
    SPARKS.length = 0;
    for (let i = 0; i < SPARK_COUNT; i++) {
      const s = createSpark(true);
      s.life = Math.floor(Math.random() * s.maxLife); // stagger start
      SPARKS.push(s);
    }
  }

  function tickSparks() {
    if (!ctx || !ambCanvas) return;
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < SPARKS.length; i++) {
      const s = SPARKS[i];
      s.life++;
      s.wobble += s.wobbleSpeed;
      s.x  += s.vx + Math.sin(s.wobble) * 0.4;
      s.y  += s.vy;

      const progress = s.life / s.maxLife;
      // fade in first 15%, full between 15‒75%, fade out last 25%
      if (progress < 0.15)       s.alpha = progress / 0.15;
      else if (progress < 0.75)  s.alpha = 1;
      else                       s.alpha = 1 - (progress - 0.75) / 0.25;

      ctx.save();
      ctx.globalAlpha = s.alpha * 0.72;
      ctx.fillStyle   = s.color;
      ctx.shadowColor = s.color;
      ctx.shadowBlur  = s.size * 4;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (s.life >= s.maxLife) {
        SPARKS[i] = createSpark();
      }
    }
  }

  /* ─── 4. LOOP PRINCIPAL ──────────────────────────────── */
  function loop() {
    if (!reduceMotion) applyParallax();
    if (!reduceMotion) tickSparks();
    rafId = requestAnimationFrame(loop);
  }

  /* ─── 5. BOTÃO MAGNÉTICO ─────────────────────────────── */
  function initMagneticButton() {
    if (!enterBtn || reduceMotion) return;

    enterBtn.addEventListener('mousemove', (e) => {
      const rect   = enterBtn.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const dist   = Math.sqrt(dx * dx + dy * dy);
      const radius = 1.6; // magnetic field radius (multiples of button half-size)

      if (dist < radius) {
        const pull = (1 - dist / radius);
        enterBtn.style.transform =
          `translate(${dx * 11 * pull}px, ${dy * 8 * pull}px) scale(${1 + pull * 0.04})`;
      }
    });

    enterBtn.addEventListener('mouseleave', () => {
      enterBtn.style.transform = '';
    });
  }

  /* ─── 6. VELAS NAS PORTAS ────────────────────────────── */
  function initCandles() {
    if (!doorLeft || !doorRight) return;
    // As <span> dentro das portas viram chamas
    const candleL = doorLeft.querySelector('span');
    const candleR = doorRight.querySelector('span');
    if (candleL) candleL.classList.add('candle-flame');
    if (candleR) candleR.classList.add('candle-flame');
  }

  /* ─── 7. TRANSIÇÃO DE ENTRADA ───────────────────────── */
  function makeClickParticles() {
    if (reduceMotion || !particles) return;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 42; i++) {
      const p = document.createElement('i');
      p.className = 'particle';
      p.style.left = `${44 + Math.random() * 12}%`;
      p.style.top  = `${42 + Math.random() * 16}%`;
      p.style.setProperty('--tx', `${(Math.random() - 0.5) * 110}vw`);
      p.style.setProperty('--ty', `${(Math.random() - 0.5) * 110}vh`);
      p.style.animation = `particle-fly ${0.7 + Math.random() * 1}s ${0.6 + Math.random() * 0.7}s ease-out forwards`;
      fragment.appendChild(p);
    }
    particles.appendChild(fragment);
  }

  function enterCantina() {
    if (running) return;
    running = true;
    enterBtn.disabled = true;
    entrance.classList.add('is-entering');
    makeClickParticles();
    cancelAnimationFrame(rafId); // para o loop durante a transição
    if (ambCanvas) ambCanvas.style.opacity = '0';

    const destination = new URL('cantina/', window.location.href);
    destination.search = window.location.search;
    destination.hash   = window.location.hash;
    window.setTimeout(
      () => window.location.assign(destination.href),
      reduceMotion ? 180 : 2100
    );
  }

  /* ─── 8. TRANSIÇÃO DE RETORNO ───────────────────────── */
  function getReturnMarker() {
    try {
      return sessionStorage.getItem('baziotti:return-to-entrance') === 'true' ||
             sessionStorage.getItem('baziotti-returning') === 'yes';
    } catch { return false; }
  }

  function clearReturnMarker() {
    try {
      sessionStorage.removeItem('baziotti:return-to-entrance');
      sessionStorage.removeItem('baziotti-returning');
    } catch { /* noop */ }
  }

  function playReturnTransition() {
    if (!getReturnMarker()) return;
    clearReturnMarker();
    entrance.classList.remove('is-returning');
    void entrance.offsetWidth;
    entrance.classList.add('is-returning');
    window.setTimeout(
      () => entrance.classList.remove('is-returning'),
      reduceMotion ? 100 : 1650
    );
  }

  /* ─── INIT ───────────────────────────────────────────── */
  applyGreeting();
  initCandles();
  initMagneticButton();

  if (!reduceMotion) {
    if (ambCanvas) {
      ctx = ambCanvas.getContext('2d');
      resizeCanvas();
      initSparks();
      window.addEventListener('resize', () => { resizeCanvas(); initSparks(); }, { passive: true });
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    if (typeof DeviceOrientationEvent !== 'undefined') {
      window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
    }
    loop();
  }

  enterBtn.addEventListener('click', enterCantina);
  window.addEventListener('pageshow', playReturnTransition);
  playReturnTransition();
})();

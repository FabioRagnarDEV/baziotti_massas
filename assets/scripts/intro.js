(() => {
  'use strict';

  const welcome = document.getElementById('welcome');
  const button = document.getElementById('enter-cantina');
  const sparkles = document.getElementById('sparkles');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let entering = false;
  let closingTimer = null;

  function hasReturnMarker() {
    try {
      return sessionStorage.getItem('baziotti:return-to-entrance') === 'true';
    } catch (error) {
      return false;
    }
  }

  function clearReturnMarker() {
    try {
      sessionStorage.removeItem('baziotti:return-to-entrance');
    } catch (error) {
      // No action is required when session storage is unavailable.
    }
  }

  function playClosingTransition() {
    if (!hasReturnMarker() && !document.documentElement.classList.contains('is-returning')) return;

    window.clearTimeout(closingTimer);
    entering = false;
    button.disabled = false;
    button.removeAttribute('aria-label');
    welcome.classList.remove('is-entering');
    document.documentElement.classList.add('is-returning');
    document.documentElement.classList.remove('is-closing');

    // Force the open-door frame before the closing transition starts.
    void welcome.offsetWidth;
    window.requestAnimationFrame(() => {
      document.documentElement.classList.add('is-closing');
    });

    closingTimer = window.setTimeout(() => {
      document.documentElement.classList.remove('is-returning', 'is-closing');
      clearReturnMarker();
    }, reduceMotion ? 180 : 1800);
  }

  function buildSparkles() {
    if (reduceMotion) return;
    const colors = ['#f8d77f', '#fff4d5', '#d7a63f', '#ffffff'];
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < 34; index += 1) {
      const spark = document.createElement('span');
      const angle = (Math.PI * 2 * index) / 34 + (Math.random() - 0.5) * 0.28;
      const distance = 150 + Math.random() * Math.max(190, Math.min(innerWidth, innerHeight) * 0.45);
      spark.className = 'spark';
      spark.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
      spark.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
      spark.style.setProperty('--size', `${2 + Math.random() * 5}px`);
      spark.style.setProperty('--delay', `${0.08 + Math.random() * 0.34}s`);
      spark.style.setProperty('--spark-color', colors[index % colors.length]);
      fragment.appendChild(spark);
    }

    sparkles.appendChild(fragment);
  }

  function enterCantina() {
    if (entering) return;
    entering = true;
    welcome.classList.add('is-entering');
    button.disabled = true;
    button.setAttribute('aria-label', 'Abrindo a cantina');

    const destination = new URL('cantina/', window.location.href);
    destination.search = window.location.search;
    destination.hash = window.location.hash;

    window.setTimeout(() => {
      window.location.assign(destination.href);
    }, reduceMotion ? 120 : 1720);
  }

  buildSparkles();
  button.addEventListener('click', enterCantina);
  window.addEventListener('pageshow', playClosingTransition);

  if (document.documentElement.classList.contains('is-returning')) {
    playClosingTransition();
  }
})();

(() => {
  'use strict';
  const entrance = document.querySelector('.entrance');
  const enterButton = document.getElementById('enter-cantina');
  const particles = document.getElementById('particles');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let running = false;

  function getReturnMarker() {
    try {
      return sessionStorage.getItem('baziotti:return-to-entrance') === 'true' ||
        sessionStorage.getItem('baziotti-returning') === 'yes';
    } catch (error) {
      return false;
    }
  }

  function clearReturnMarker() {
    try {
      sessionStorage.removeItem('baziotti:return-to-entrance');
      sessionStorage.removeItem('baziotti-returning');
    } catch (error) {
      // A navegação continua funcional quando o armazenamento não está disponível.
    }
  }

  function makeParticles() {
    if (reduceMotion || !particles) return;
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 34; index += 1) {
      const particle = document.createElement('i');
      particle.className = 'particle';
      particle.style.left = `${46 + Math.random() * 8}%`;
      particle.style.top = `${44 + Math.random() * 12}%`;
      particle.style.setProperty('--tx', `${(Math.random() - .5) * 90}vw`);
      particle.style.setProperty('--ty', `${(Math.random() - .5) * 90}vh`);
      particle.style.animation = `particle-fly ${.8 + Math.random() * .9}s ${.7 + Math.random() * .6}s ease-out forwards`;
      fragment.appendChild(particle);
    }
    particles.appendChild(fragment);
  }

  function enterCantina() {
    if (running) return;
    running = true;
    enterButton.disabled = true;
    entrance.classList.add('is-entering');
    makeParticles();
    const destination = new URL('cantina/', window.location.href);
    destination.search = window.location.search;
    destination.hash = window.location.hash;
    window.setTimeout(() => window.location.assign(destination.href), reduceMotion ? 180 : 2100);
  }

  function playReturnTransition() {
    if (!getReturnMarker()) return;
    clearReturnMarker();
    entrance.classList.remove('is-returning');
    void entrance.offsetWidth;
    entrance.classList.add('is-returning');
    window.setTimeout(() => entrance.classList.remove('is-returning'), reduceMotion ? 100 : 1650);
  }

  enterButton.addEventListener('click', enterCantina);
  window.addEventListener('pageshow', playReturnTransition);
  playReturnTransition();
})();

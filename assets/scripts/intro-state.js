(() => {
  'use strict';

  try {
    if (sessionStorage.getItem('baziotti:return-to-entrance') === 'true') {
      document.documentElement.classList.add('is-returning');
    }
  } catch (error) {
    // The experience remains functional when session storage is unavailable.
  }
})();

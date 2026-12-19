/* ============================================================
   CHRISTMAS DECORATION MODULE
   Seasonal behaviour only. Styles are kept in the common style.css.
   Does not change links, handlers, button positions or other modules.
============================================================ */
(() => {
  'use strict';

  const scriptURL = document.currentScript && document.currentScript.src
    ? document.currentScript.src
    : new URL('js/christmas-buttons.js', window.location.href).href;

  const branchURL = new URL('../assets/christmas/christmas-branch.png', scriptURL).href;

  const addHeroBranch = () => {
    const heroOverlay = document.querySelector('.hero .hero-overlay');
    if (!heroOverlay || heroOverlay.querySelector('.christmas-branch')) return;

    const branch = document.createElement('div');
    branch.className = 'christmas-branch';
    branch.setAttribute('aria-hidden', 'true');

    const image = document.createElement('img');
    image.className = 'christmas-branch-image';
    image.src = branchURL;
    image.alt = '';
    image.decoding = 'async';
    image.draggable = false;

    const lights = document.createElement('span');
    lights.className = 'christmas-branch-lights';

    branch.append(image, lights);
    heroOverlay.appendChild(branch);
  };

  const decorateButtons = () => {
    const buttons = document.querySelectorAll(
      '.floating-yandex, .tg-button, .wa-button'
    );

    if (!buttons.length) return;

    document.body.classList.add('christmas-mode');

    buttons.forEach((button) => {
      button.classList.add('christmas-bauble-button');
      button.setAttribute('data-christmas-decorated', 'true');
    });
  };

  const init = () => {
    addHeroBranch();
    decorateButtons();

    // Also catches buttons inserted later by existing site scripts.
    const observer = new MutationObserver(() => {
      addHeroBranch();
      decorateButtons();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  // Hide the Christmas thread while scrolling
  window.addEventListener('scroll', () => {
    document.body.classList.toggle(
      'christmas-scrolled',
      window.scrollY > 50
    );
  }, { passive: true });

})();

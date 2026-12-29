/* Add the motorcycle stamp to the Contacts card without changing its HTML. */
(function () {
  function addContactsSticker() {
    const card = document.querySelector('#contacts > .card');
    if (!card || card.querySelector('.contacts-sticker')) return;

    const sticker = document.createElement('img');
    sticker.className = 'contacts-sticker';
    sticker.src = 'moto_bmv_01.webp';
    sticker.alt = 'DmitryCL Saint-Petersburg - Tallinn';
    sticker.loading = 'lazy';
    sticker.decoding = 'async';
    sticker.setAttribute('aria-hidden', 'true');

    sticker.classList.add('travel-map-trigger');
    sticker.style.cursor = 'pointer';
    sticker.title = 'Open travel map';
    sticker.setAttribute('data-travel-map-open', '');
    sticker.style.cursor = 'pointer';
    sticker.style.transformOrigin = '50% 50%';
    sticker.style.transition = 'transform 0.25s ease, filter 0.25s ease';

    sticker.addEventListener('mouseenter', () => {
      sticker.style.transform = 'rotate(-3deg) scale(1.035)';
      sticker.style.filter = 'drop-shadow(0 5px 8px rgba(0,0,0,.25))';
    });

    sticker.addEventListener('mouseleave', () => {
      sticker.style.transform = '';
      sticker.style.filter = '';
    });
    sticker.setAttribute('role', 'button');
    sticker.setAttribute('tabindex', '0');
    sticker.setAttribute('aria-label', 'Open Travel Map');

    card.appendChild(sticker);


  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addContactsSticker, { once: true });
  } else {
    addContactsSticker();
  }
})();

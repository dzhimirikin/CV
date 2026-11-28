/* Add the motorcycle stamp to the Contacts card without changing its HTML. */
(function () {
  function addContactsSticker() {
    const card = document.querySelector('#contacts > .card');
    if (!card || card.querySelector('.contacts-sticker')) return;

    const sticker = document.createElement('img');
    sticker.className = 'contacts-sticker';
    sticker.src = 'moto_transalp.webp';
    sticker.alt = 'DmitryCL Saint-Petersburg - Tallinn';
    sticker.loading = 'lazy';
    sticker.decoding = 'async';
    sticker.setAttribute('aria-hidden', 'true');
    card.appendChild(sticker);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addContactsSticker, { once: true });
  } else {
    addContactsSticker();
  }
})();

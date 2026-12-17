/* ============================================================
   GNOME ON HERO
   Independent module: does not modify the existing HERO intro.
============================================================ */
(() => {
  'use strict';

  const initGnome = () => {
    const hero = document.querySelector('.hero');
    if (!hero || hero.querySelector('.hero-gnome')) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.matchMedia('(max-width: 700px)').matches;

    const actor = document.createElement('div');
    actor.className = 'hero-gnome';
    actor.setAttribute('aria-hidden', 'true');
    actor.innerHTML = `
      <img class="hero-gnome__pose hero-gnome__sitting"
           src="assets/gnome/gnome-sitting.png" alt="" draggable="false">
      <img class="hero-gnome__pose hero-gnome__standing"
           src="assets/gnome/gnome-standing.png" alt="" draggable="false">
    `;

    // Append outside .hero-flip so the character is not mirrored by the intro animation.
    const overlay = hero.querySelector('.hero-overlay') || hero;
    overlay.appendChild(actor);
    actor.classList.add('is-resting');

    if (reduceMotion || isSmallScreen) {
      actor.classList.add('is-resting');
      return;
    }

    const sittingImage = actor.querySelector('.hero-gnome__sitting');
    const standingImage = actor.querySelector('.hero-gnome__standing');
    let stopped = false;
    let busy = false;
    let timer = null;
    let activeAnimation = null;

    const randomBetween = (min, max) => Math.round(min + Math.random() * (max - min));
    const wait = (ms) => new Promise(resolve => {
      timer = window.setTimeout(resolve, ms);
    });

    const isVisible = () => {
      const rect = hero.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    };

    const pause = async (ms) => {
      const end = Date.now() + ms;
      while (!stopped && Date.now() < end) {
        if (document.hidden || !isVisible()) {
          await wait(1000);
        } else {
          await wait(Math.min(500, end - Date.now()));
        }
      }
    };

    const animatePosition = async (distance, duration) => {
      if (typeof actor.animate !== 'function') {
        actor.style.transform = `translateX(${distance}px)`;
        await pause(duration);
        return;
      }
      activeAnimation = actor.animate(
        [
          { transform: 'translateX(0)' },
          { transform: `translateX(${distance}px)` }
        ],
        { duration, easing: 'cubic-bezier(.42,0,.58,1)', fill: 'forwards' }
      );
      try { await activeAnimation.finished; } catch (_) { /* cancelled */ }
      actor.style.transform = `translateX(${distance}px)`;
      activeAnimation.cancel();
      activeAnimation = null;
    };

    const setPose = (pose) => {
      actor.classList.toggle('is-standing', pose === 'standing');
      actor.classList.toggle('is-sitting', pose === 'sitting');
    };

    const walk = async () => {
      if (busy || stopped) return;
      busy = true;

      // Stand up, then switch to the full-body walking pose.
      actor.classList.add('is-getting-up');
      await pause(650);
      if (stopped) return;
      setPose('standing');
      actor.classList.remove('is-getting-up');
      actor.classList.add('is-walking');

      const distance = -Math.min(190, Math.max(105, hero.clientWidth * 0.13));
      await animatePosition(distance, randomBetween(3600, 4800));
      if (stopped) return;

      actor.classList.remove('is-walking');
      await pause(randomBetween(900, 1700));
      if (stopped) return;

      actor.classList.add('is-walking');
      if (typeof actor.animate === 'function') {
        activeAnimation = actor.animate(
          [
            { transform: `translateX(${distance}px)` },
            { transform: 'translateX(0)' }
          ],
          { duration: randomBetween(3300, 4400), easing: 'cubic-bezier(.42,0,.58,1)', fill: 'forwards' }
        );
        try { await activeAnimation.finished; } catch (_) { /* cancelled */ }
        actor.style.transform = 'translateX(0)';
        activeAnimation.cancel();
        activeAnimation = null;
      } else {
        actor.style.transform = 'translateX(0)';
      }

      actor.classList.remove('is-walking');
      actor.classList.add('is-sitting-down');
      await pause(500);
      if (stopped) return;
      setPose('sitting');
      actor.classList.remove('is-sitting-down');
      actor.style.transform = '';
      busy = false;
    };

    const schedule = async () => {
      while (!stopped) {
        await pause(randomBetween(22000, 42000));
        if (stopped) break;
        if (document.hidden || !isVisible()) continue;
        await walk();
      }
    };

    const stop = () => {
      stopped = true;
      if (timer !== null) window.clearTimeout(timer);
      if (activeAnimation) activeAnimation.cancel();
    };

    window.addEventListener('pagehide', stop, { once: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !busy) actor.classList.add('is-resting');
    });

    // Wait until both transparent PNGs have loaded before starting the cycle.
    Promise.all([sittingImage.decode?.().catch(() => {}), standingImage.decode?.().catch(() => {})])
      .then(() => schedule());
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGnome, { once: true });
  } else {
    initGnome();
  }
})();


/* ============================================================
   GNOME ON HERO
   Animated sprite module
============================================================ */

(() => {
  'use strict';

  const initGnome = () => {
    const hero = document.querySelector('.hero');
    if (!hero || hero.querySelector('.hero-gnome')) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const smallScreen = window.matchMedia(
      '(max-width: 700px)'
    ).matches;

    const actor = document.createElement('div');
    actor.className = 'hero-gnome is-sitting';
    actor.setAttribute('aria-hidden', 'true');

    const img = document.createElement('img');
    img.alt = '';
    img.draggable = false;

    actor.appendChild(img);

    const overlay = hero.querySelector('.hero-overlay') || hero;
    overlay.appendChild(actor);

    // До завершения заставки гном скрыт.
    actor.style.opacity = '0';
    actor.style.visibility = 'hidden';
    actor.style.transition = 'opacity 700ms ease';

    const sittingFrames = Array.from(
      { length: 8 },
      (_, i) =>
        `assets/gnome/sitting/sittin-${String(i + 1).padStart(2, '0')}.png`
    );

    const walkingFrames = Array.from(
      { length: 8 },
      (_, i) =>
        `assets/gnome/walking/walkin-${String(i + 1).padStart(2, '0')}.png`
    );

    let frameTimer = null;
    let activeAnimation = null;
    let stopped = false;

    const sleep = ms => new Promise(resolve => {
      window.setTimeout(resolve, ms);
    });

    const random = (min, max) =>
      Math.round(min + Math.random() * (max - min));

    const showFrame = (frames, index) => {
      img.src = frames[index % frames.length];
    };

    const playFrames = (frames, interval) => {
      let index = 0;

      showFrame(frames, index);

      if (frameTimer) {
        clearInterval(frameTimer);
      }

      frameTimer = window.setInterval(() => {
        index = (index + 1) % frames.length;
        showFrame(frames, index);
      }, interval);
    };

    const stopFrames = () => {
      if (frameTimer) {
        clearInterval(frameTimer);
        frameTimer = null;
      }
    };

    const isVisible = () => {
      const rect = hero.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    };

    const waitWhileVisible = async ms => {
      const end = Date.now() + ms;

      while (!stopped && Date.now() < end) {
        if (document.hidden || !isVisible()) {
          await sleep(1000);
        } else {
          await sleep(Math.min(500, end - Date.now()));
        }
      }
    };


const move = async (distance, duration) => {
  actor.style.transform = 'scaleX(-1)';

  if (typeof actor.animate !== 'function') {
    actor.style.transform = `translateX(${-distance}px) scaleX(-1)`;
    await sleep(duration);
    return;
  }

  activeAnimation = actor.animate(
    [
      { transform: 'translateX(0) scaleX(-1)' },
      { transform: `translateX(${-distance}px) scaleX(-1)` }
    ],
    {
      duration,
      easing: 'ease-in-out',
      fill: 'forwards'
    }
  );

  try {
    await activeAnimation.finished;
  } catch (_) {}

  if (stopped) return;

  actor.style.transform = `translateX(${-distance}px) scaleX(-1)`;
  activeAnimation.cancel();
  activeAnimation = null;
};


const returnHome = async (distance, duration) => {
  actor.style.transform = `translateX(${-distance}px)`;

  if (typeof actor.animate !== 'function') {
    actor.style.transform = 'translateX(0)';
    await sleep(duration);
    return;
  }

  activeAnimation = actor.animate(
    [
      { transform: `translateX(${-distance}px)` },
      { transform: 'translateX(0)' }
    ],
    {
      duration,
      easing: 'ease-in-out',
      fill: 'forwards'
    }
  );

  try {
    await activeAnimation.finished;
  } catch (_) {}

  if (stopped) return;

  actor.style.transform = 'translateX(0)';
  activeAnimation.cancel();
  activeAnimation = null;
};


    const walkCycle = async () => {
      if (stopped) return;

      actor.classList.add('is-changing');
      await sleep(500);

      if (stopped) return;

      actor.classList.remove('is-sitting');
      actor.classList.add('is-walking');

      playFrames(walkingFrames, 125);

      // Полная ширина маршрута вдоль нижней границы HERO
      const overlayRect = overlay.getBoundingClientRect();
      const actorRect = actor.getBoundingClientRect();

      const leftMargin = 12;

      const distance = Math.max(
        0,
        actorRect.left - (overlayRect.left + leftMargin)
      );

      await move(distance, random(21000, 28200));

      if (stopped) return;

      actor.classList.remove('is-walking');
      stopFrames();

      await waitWhileVisible(random(1000, 1800));

      if (stopped) return;

      actor.classList.add('is-walking');
      playFrames(walkingFrames, 125);

      await returnHome(distance, random(19800, 26400));

      if (stopped) return;

      stopFrames();
      actor.classList.remove('is-walking');
      actor.classList.add('is-changing');

      await sleep(500);

      if (stopped) return;

      actor.classList.remove('is-changing');
      actor.classList.add('is-sitting');

      playFrames(sittingFrames, 260);
    };


// Show the first frame immediately.
// Preload all remaining frames in the background.

const preload = frames => {
  frames.forEach(src => {
    const image = new Image();
    image.src = src;
  });
};

const start = async () => {

  // Предварительно загружаем все кадры.
  preload([...sittingFrames, ...walkingFrames]);

  // Ждём завершения HERO, если вступительная анимация ещё идёт.
  if (hero.dataset.introComplete !== 'true') {
    await new Promise(resolve => {
      const onIntroComplete = () => resolve();

      window.addEventListener('heroIntroComplete', onIntroComplete, {
        once: true
      });

      // Повторная проверка исключает ситуацию,
      // когда HERO завершился между проверкой и подпиской.
      if (hero.dataset.introComplete === 'true') {
        window.removeEventListener('heroIntroComplete', onIntroComplete);
        resolve();
      }
    });
  }

  if (stopped) return;

  // Показываем гнома.
  showFrame(sittingFrames, 0);

  actor.style.visibility = 'visible';

  requestAnimationFrame(() => {
    actor.style.opacity = '1';
  });

  // На мобильных и при reduced motion оставляем статичный кадр.
  if (reduceMotion || smallScreen) {
    return;
  }

  // Небольшая пауза перед анимацией сидения.
  await sleep(500);

  if (stopped) return;

  playFrames(sittingFrames, 260);

  while (!stopped) {
    await waitWhileVisible(random(22000, 42000));

    if (stopped) break;

    if (!document.hidden && isVisible()) {
      await walkCycle();
    }
  }
};

    const stop = () => {
      stopped = true;
      stopFrames();

      if (activeAnimation) {
        activeAnimation.cancel();
      }
    };

    window.addEventListener('pagehide', stop, { once: true });

    start();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGnome, {
      once: true
    });
  } else {
    initGnome();
  }

})();

export function initTours(motionApi) {
  const MS = 5000;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('p');
  let cur = null;
  let lastFocus = null;

  document.querySelectorAll('[data-tour]').forEach((tourEl) => {
    const tabs = Array.from(tourEl.querySelectorAll('.tour-tab'));
    const imgs = Array.from(tourEl.querySelectorAll('.tour-stage img'));
    const cap = tourEl.querySelector('.tour-cap');
    const stage = tourEl.querySelector('.tour-stage');

    let idx = 0;
    let timer = null;
    let visible = false;
    let stopped = reduce;

    tourEl.style.setProperty('--tour-ms', MS + 'ms');

    function go(n) {
      idx = (n + imgs.length) % imgs.length;
      tabs.forEach((b, k) => {
        b.setAttribute('aria-selected', k === idx ? 'true' : 'false');
        b.tabIndex = k === idx ? 0 : -1;
      });
      imgs.forEach((im, k) => {
        im.classList.toggle('on', k === idx);
      });
      if (cap) cap.textContent = imgs[idx].getAttribute('data-cap') || '';
      const nextImg = imgs[(idx + 1) % imgs.length];
      if (nextImg && nextImg.loading === 'lazy') nextImg.loading = 'eager';
      restart();
    }

    function restart() {
      clearTimeout(timer);
      tourEl.classList.remove('playing');
      if (stopped || !visible || document.hidden) return;
      void tourEl.offsetWidth;
      tourEl.classList.add('playing');
      timer = setTimeout(() => go(idx + 1), MS);
    }

    function stop() {
      stopped = true;
      clearTimeout(timer);
      tourEl.classList.remove('playing');
    }

    tabs.forEach((b, k) => {
      b.addEventListener('click', () => {
        stop();
        go(k);
      });
      b.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          stop();
          go(idx + (e.key === 'ArrowRight' ? 1 : -1));
          tabs[idx].focus();
        }
      });
    });

    if (stage) {
      stage.addEventListener('click', () => {
        stop();
        openLightbox({
          imgs,
          go,
          get i() {
            return idx;
          },
        });
      });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          restart();
        },
        { threshold: 0.45 }
      ).observe(tourEl);
    }

    document.addEventListener('visibilitychange', restart);
    go(0);
  });

  function showLightboxImage() {
    if (!cur) return;
    const im = cur.imgs[cur.i];
    lbImg.src = im.src;
    lbImg.alt = im.alt;
    lbCap.textContent = im.getAttribute('data-cap') || '';
  }

  function openLightbox(controller) {
    cur = controller;
    lastFocus = document.activeElement;
    showLightboxImage();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (motionApi && motionApi.lenis) motionApi.lenis.stop();
    const closeBtn = lb.querySelector('.lb-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    if (motionApi && motionApi.lenis) motionApi.lenis.start();
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function step(delta) {
    if (!cur) return;
    cur.go(cur.i + delta);
    showLightboxImage();
  }

  lb.querySelector('.lb-close')?.addEventListener('click', closeLightbox);
  lb.querySelector('.lb-prev')?.addEventListener('click', () => step(-1));
  lb.querySelector('.lb-next')?.addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });

  let sx = null;
  lb.addEventListener(
    'touchstart',
    (e) => {
      sx = e.touches[0].clientX;
    },
    { passive: true }
  );
  lb.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    sx = null;
  });
}

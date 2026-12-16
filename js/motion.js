import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits text nodes inside an element into masked words while preserving <em> tags.
 */
function splitWords(el) {
  if (!el || el.dataset.splitDone) return [];
  el.dataset.splitDone = '1';
  const words = [];

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const wrap = document.createElement('span');
          wrap.className = 'split-word-wrap';
          const inner = document.createElement('span');
          inner.className = 'split-word';
          inner.textContent = part;
          wrap.appendChild(inner);
          frag.appendChild(wrap);
          words.push(inner);
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  }

  Array.from(el.childNodes).forEach(walk);
  return words;
}

export function initMotion(ocean) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---------------------------------------------------------------------------
  // 1. Lenis Smooth Scroll synced with GSAP Ticker & ScrollTrigger
  // ---------------------------------------------------------------------------
  let lenis = null;
  let scrollVelocity = 0;

  if (!reducedMotion) {
    lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      scrollVelocity = e.velocity || 0;
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  function scrollToTarget(selector) {
    if (selector === '#top') {
      if (lenis) lenis.scrollTo(0, { duration: 1.25 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -64, duration: 1.3 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      scrollToTarget(href);
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Hero Split & Cinematic Sonar Preloader
  // ---------------------------------------------------------------------------
  const heroTitle = document.querySelector('.hero-title');
  const heroWords = splitWords(heroTitle);
  const preloader = document.getElementById('preloader');

  function revealHero() {
    if (reducedMotion) {
      gsap.set(['.hero-status', '.hero-sub', '.hero-cta-row', '.hero-telemetry', '.site-nav'], {
        opacity: 1,
        y: 0,
      });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo(
      '.site-nav',
      { y: -28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      0
    )
      .fromTo(
        '.hero-status',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85 },
        0.08
      )
      .fromTo(
        heroWords,
        { yPercent: 118, rotate: 2.5 },
        { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.045 },
        0.12
      )
      .fromTo(
        '.hero-sub',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95 },
        0.42
      )
      .fromTo(
        '.hero-cta-row > *',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
        0.52
      )
      .fromTo(
        '.hero-telemetry',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0.65
      );
  }

  if (preloader && !reducedMotion) {
    const countEl = preloader.querySelector('.preloader-count');
    const counter = { val: 0 };

    const preTl = gsap.timeline({
      onComplete: () => {
        preloader.style.display = 'none';
        ocean.triggerRipple(0, -3.5, 1.3);
      },
    });

    preTl
      .to('.preloader-rings .ring-outer', { strokeDashoffset: 0, duration: 0.72, ease: 'power3.inOut' }, 0)
      .to('.preloader-rings .ring-mid', { strokeDashoffset: 0, duration: 0.65, ease: 'power3.inOut' }, 0.1)
      .to('.preloader-rings .ring-core', { scale: 1, duration: 0.45, ease: 'back.out(2.2)' }, 0.25)
      .to(
        counter,
        {
          val: 100,
          duration: 0.78,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (countEl) countEl.textContent = String(Math.round(counter.val)).padStart(2, '0');
          },
        },
        0
      )
      .to(
        '.preloader-inner',
        { y: -24, opacity: 0, duration: 0.35, ease: 'power3.in' },
        0.78
      )
      .to(
        preloader,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.75,
          ease: 'expo.inOut',
          onStart: revealHero,
        },
        0.84
      );
  } else {
    if (preloader) preloader.style.display = 'none';
    revealHero();
  }

  // ---------------------------------------------------------------------------
  // 3. Sticky Nav State & Global Ocean Depth Telemetry HUD
  // ---------------------------------------------------------------------------
  const siteNav = document.querySelector('.site-nav');
  const depthHud = document.querySelector('.depth-hud');
  const depthValue = document.getElementById('depth-meters');
  const depthFill = document.querySelector('.depth-fill');
  const depthNodes = Array.from(document.querySelectorAll('.depth-node'));

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const p = self.progress;
      ocean.setScrollProgress(p);

      if (siteNav) {
        siteNav.classList.toggle('is-scrolled', window.scrollY > 40);
      }
      if (depthValue) {
        const meters = Math.round(p * 420);
        depthValue.textContent = String(meters).padStart(3, '0') + 'm';
      }
      if (depthFill) {
        depthFill.style.height = (p * 100).toFixed(1) + '%';
      }
    },
  });

  // Switch Depth HUD ink when scrolling over the coastal sand sections
  const sandSurface = document.querySelector('.sand-surface');
  if (sandSurface && depthHud) {
    ScrollTrigger.create({
      trigger: sandSurface,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => depthHud.classList.add('on-sand'),
      onLeave: () => depthHud.classList.remove('on-sand'),
      onEnterBack: () => depthHud.classList.add('on-sand'),
      onLeaveBack: () => depthHud.classList.remove('on-sand'),
    });
  }

  // Active Depth Node tracking
  depthNodes.forEach((btn) => {
    const targetSel = btn.getAttribute('data-target');
    const sec = document.querySelector(targetSel);
    btn.addEventListener('click', () => scrollToTarget(targetSel));
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 55%',
      end: 'bottom 55%',
      onEnter: () => setActiveDepth(btn),
      onEnterBack: () => setActiveDepth(btn),
    });
  });

  function setActiveDepth(activeBtn) {
    depthNodes.forEach((n) => n.classList.toggle('active', n === activeBtn));
  }

  // ---------------------------------------------------------------------------
  // 4. Hero Parallax Scrub & Scroll-Driven Animations
  // ---------------------------------------------------------------------------
  if (!reducedMotion) {
    gsap.to('.hero-inner', {
      yPercent: -14,
      opacity: 0.15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-header',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Kinetic velocity-reactive marquee ("Where I've Built")
    const tracks = gsap.utils.toArray('.marquee-track');
    if (tracks.length) {
      let xPos = 0;
      gsap.ticker.add((_, deltaRatio) => {
        const velBoost = Math.min(Math.abs(scrollVelocity) * 0.045, 3.2);
        const dir = scrollVelocity < -0.5 ? -1 : 1;
        xPos -= (0.042 + velBoost * 0.025) * dir * deltaRatio;
        if (xPos <= -100) xPos += 100;
        if (xPos >= 0) xPos -= 100;
        tracks.forEach((tr) => {
          tr.style.transform = `translate3d(${xPos.toFixed(3)}%, 0, 0)`;
        });
      });
    }

    // Masked split-word reveals for all section headings
    document.querySelectorAll('[data-split="scroll"]').forEach((el) => {
      const words = splitWords(el);
      gsap.fromTo(
        words,
        { yPercent: 112, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.95,
          stagger: 0.04,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // Agent Stage Choreography
    gsap.from('.agent-card', {
      y: 48,
      scale: 0.96,
      opacity: 0,
      duration: 0.95,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.agent-stage',
        start: 'top 80%',
        once: true,
      },
    });

    gsap.from('.agent-stage .chip', {
      scale: 0.82,
      opacity: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: '.agent-stage',
        start: 'top 76%',
        once: true,
      },
    });

    // Capabilities Cards & Top Hairline Draw
    document.querySelectorAll('.cap-card').forEach((card, i) => {
      gsap.from(card, {
        y: 44,
        opacity: 0,
        duration: 0.9,
        delay: i * 0.09,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          once: true,
          onEnter: () => card.classList.add('is-revealed'),
        },
      });
    });

    // Selected Work Showcases
    gsap.from('.work-card', {
      y: 64,
      opacity: 0,
      duration: 1.05,
      stagger: 0.14,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.work-grid',
        start: 'top 84%',
        once: true,
      },
    });

    // Subtle 3D tilt hover on Work Cards (desktop fine pointer)
    if (isFinePointer) {
      document.querySelectorAll('.work-card').forEach((card) => {
        const rx = gsap.quickTo(card, 'rotateX', { duration: 0.45, ease: 'power3.out' });
        const ry = gsap.quickTo(card, 'rotateY', { duration: 0.45, ease: 'power3.out' });
        gsap.set(card, { transformPerspective: 1100 });

        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          rx(-py * 3.4);
          ry(px * 3.4);
        });
        card.addEventListener('pointerleave', () => {
          rx(0);
          ry(0);
        });
      });
    }

    // Hairline Rules Draw
    document.querySelectorAll('.hairline-rule').forEach((rule) => {
      gsap.from(rule, {
        scaleX: 0,
        duration: 1.0,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: rule,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Experience Rows & Stat Rows
    gsap.from('.exp-row', {
      y: 28,
      opacity: 0,
      duration: 0.78,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.exp-list',
        start: 'top 84%',
        once: true,
      },
    });

    gsap.from('.stat-row', {
      y: 24,
      opacity: 0,
      duration: 0.78,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.stats-list',
        start: 'top 84%',
        once: true,
      },
    });

    // Numeric Odometer Count-Ups
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.getAttribute('data-count'));
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const obj = { n: 0 };

      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            n: target,
            duration: 1.45,
            ease: 'expo.out',
            onUpdate: () => {
              el.textContent = prefix + Math.round(obj.n).toLocaleString('en-US') + suffix;
            },
          });
        },
      });
    });

    // Footer CTA Stagger
    gsap.from('.footer-ctas > *', {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.07,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.footer-ctas',
        start: 'top 90%',
        once: true,
      },
    });
  } else {
    document.querySelectorAll('.cap-card').forEach((c) => c.classList.add('is-revealed'));
  }

  // ---------------------------------------------------------------------------
  // 5. Magnetic Micro-Interactions & Custom Fluid Cursor (Desktop Only)
  // ---------------------------------------------------------------------------
  if (isFinePointer && !reducedMotion) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const strength = Number(el.getAttribute('data-magnetic')) || 0.28;
        mx((e.clientX - (r.left + r.width / 2)) * strength);
        my((e.clientY - (r.top + r.height / 2)) * strength);
      });
      el.addEventListener('pointerleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.45)' });
      });
    });

    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const label = document.querySelector('.cursor-label');

    if (dot && ring && label) {
      const dx = gsap.quickTo(dot, 'x', { duration: 0.09, ease: 'power3.out' });
      const dy = gsap.quickTo(dot, 'y', { duration: 0.09, ease: 'power3.out' });
      const rx = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
      const ry = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

      let visible = false;
      window.addEventListener('pointermove', (e) => {
        if (!visible) {
          visible = true;
          dot.style.opacity = '1';
          ring.style.opacity = '1';
        }
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);

        const target = e.target;
        const onSand = Boolean(target && target.closest && target.closest('.sand-surface'));
        ring.classList.toggle('is-light', onSand && !ring.classList.contains('is-active'));
      });

      document.addEventListener('pointerleave', () => {
        visible = false;
        dot.style.opacity = '0';
        ring.style.opacity = '0';
      });

      document.querySelectorAll('[data-cursor]').forEach((el) => {
        el.addEventListener('pointerenter', () => {
          label.textContent = el.getAttribute('data-cursor') || '';
          ring.classList.add('is-active');
        });
        el.addEventListener('pointerleave', () => {
          ring.classList.remove('is-active');
        });
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Interactive 3D Dive Mode Controller
  // ---------------------------------------------------------------------------
  const diveToggleBtns = document.querySelectorAll('[data-enter-dive]');
  const diveExitBtn = document.getElementById('dive-exit');
  const beaconDrawer = document.getElementById('beacon-drawer');
  const drawerTag = document.getElementById('beacon-drawer-tag');
  const drawerTitle = document.getElementById('beacon-drawer-title');
  const drawerDesc = document.getElementById('beacon-drawer-desc');
  const drawerJump = document.getElementById('beacon-drawer-jump');
  let activeBeaconTarget = '#work';

  function enterDive() {
    document.body.classList.add('dive-mode');
    if (lenis) lenis.stop();
    ocean.enterDiveMode();
    if (beaconDrawer) beaconDrawer.classList.remove('open');
    document.querySelectorAll('.beacon-pin').forEach((p) => p.classList.remove('is-selected'));
  }

  function exitDive(jumpSelector) {
    document.body.classList.remove('dive-mode');
    ocean.exitDiveMode();
    if (lenis) lenis.start();
    if (beaconDrawer) beaconDrawer.classList.remove('open');
    if (jumpSelector) {
      setTimeout(() => scrollToTarget(jumpSelector), 260);
    }
  }

  diveToggleBtns.forEach((btn) => btn.addEventListener('click', enterDive));
  if (diveExitBtn) diveExitBtn.addEventListener('click', () => exitDive());

  document.querySelectorAll('.beacon-pin[data-beacon]').forEach((pin) => {
    pin.addEventListener('click', () => {
      const id = pin.getAttribute('data-beacon');
      const data = ocean.beacons.find((b) => b.id === id);
      if (!data) return;
      ocean.focusBeacon(id);
      document.querySelectorAll('.beacon-pin').forEach((p) => p.classList.toggle('is-selected', p === pin));
      if (drawerTag) drawerTag.textContent = data.tag;
      if (drawerTitle) drawerTitle.textContent = data.title;
      if (drawerDesc) drawerDesc.textContent = data.desc;
      activeBeaconTarget = data.target;
      if (beaconDrawer) beaconDrawer.classList.add('open');
    });
  });

  if (drawerJump) {
    drawerJump.addEventListener('click', () => exitDive(activeBeaconTarget));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ocean.isDiveMode()) {
      exitDive();
    }
  });

  return { lenis, scrollToTarget };
}

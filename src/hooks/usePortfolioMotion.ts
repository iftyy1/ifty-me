import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { oceanBridge } from '../state/oceanStore';
import { oceanAudio } from '../utils/audio';

gsap.registerPlugin(ScrollTrigger);

function splitWords(el: Element | null): HTMLElement[] {
  if (!el || (el as HTMLElement).dataset.splitDone) return [];
  (el as HTMLElement).dataset.splitDone = '1';
  const words: HTMLElement[] = [];

  function walk(node: ChildNode) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent || '').split(/(\s+)/);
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
      node.parentNode?.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  }

  Array.from(el.childNodes).forEach(walk);
  return words;
}

export function usePortfolioMotion(
  preloaderDone: boolean,
  scrollLocked: boolean,
  onDepthChange: (meters: number, progress: number, activeId: string, onSand: boolean) => void
) {
  const lenisRef = useRef<Lenis | null>(null);
  const heroRevealedRef = useRef(false);

  const scrollToTarget = useCallback((selector: string) => {
    if (selector === '#top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Lock/unlock Lenis when Dive 3D, Case Study Drawer, or Lightbox is open
  useEffect(() => {
    if (scrollLocked) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, [scrollLocked]);

  // Trigger Hero entrance choreography right when preloader finishes
  useEffect(() => {
    if (!preloaderDone || heroRevealedRef.current) return;
    heroRevealedRef.current = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroTitle = document.querySelector('.hero-title');
    const heroWords = splitWords(heroTitle);

    if (reducedMotion) {
      gsap.set(['.site-nav', '.hero-status', '.hero-sub', '.hero-cta-row > *', '.hero-telemetry'], {
        opacity: 1,
        y: 0,
      });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.site-nav', { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85 }, 0)
      .fromTo('.hero-status', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.06)
      .fromTo(
        heroWords,
        { yPercent: 118, rotate: 2.2 },
        { yPercent: 0, rotate: 0, duration: 1.05, stagger: 0.045 },
        0.1
      )
      .fromTo('.hero-sub', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.36)
      .fromTo(
        '.hero-cta-row > *',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.07 },
        0.46
      )
      .fromTo('.hero-telemetry', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.58);
  }, [preloaderDone]);

  // Main GSAP + Lenis + ScrollTrigger + Cursor + Magnetic lifecycle
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let marqueeFn: ((_: number, deltaRatio: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', (e: { velocity?: number }) => {
        ScrollTrigger.update();
        oceanBridge.scrollVelocity = e.velocity || 0;
      });

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const siteNav = document.querySelector('.site-nav');
      let currentZone = '#top';
      let onSand = false;

      const sections = ['#top', '#agent', '#capabilities', '#work', '#experience', '#contact'];
      sections.forEach((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => {
            currentZone = sel;
          },
          onEnterBack: () => {
            currentZone = sel;
          },
        });
      });

      const sandSurface = document.querySelector('.sand-surface');
      if (sandSurface) {
        ScrollTrigger.create({
          trigger: sandSurface,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            onSand = true;
          },
          onLeave: () => {
            onSand = false;
          },
          onEnterBack: () => {
            onSand = true;
          },
          onLeaveBack: () => {
            onSand = false;
          },
        });
      }

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const p = self.progress;
          oceanBridge.scrollProgress = p;
          oceanAudio.setDepth(p);
          if (siteNav) {
            siteNav.classList.toggle('is-scrolled', window.scrollY > 40);
          }
          onDepthChange(Math.round(p * 420), p, currentZone, onSand);
        },
      });

      if (!reducedMotion) {
        // Hero scroll parallax
        gsap.to('.hero-inner', {
          yPercent: -14,
          opacity: 0.14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-header',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Velocity-reactive marquee
        const tracks = gsap.utils.toArray<HTMLElement>('.marquee-track');
        if (tracks.length) {
          let xPos = 0;
          marqueeFn = (_, deltaRatio) => {
            const velBoost = Math.min(Math.abs(oceanBridge.scrollVelocity) * 0.045, 3.2);
            const dir = oceanBridge.scrollVelocity < -0.5 ? -1 : 1;
            xPos -= (0.042 + velBoost * 0.025) * dir * deltaRatio;
            if (xPos <= -100) xPos += 100;
            if (xPos >= 0) xPos -= 100;
            tracks.forEach((tr) => {
              tr.style.transform = `translate3d(${xPos.toFixed(3)}%, 0, 0)`;
            });
          };
          gsap.ticker.add(marqueeFn);
        }

        // Scroll split-word reveals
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

        // Agent stage choreography
        gsap.from('.agent-card', {
          y: 44,
          scale: 0.96,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.agent-stage', start: 'top 82%', once: true },
        });

        gsap.from('.agent-stage .chip', {
          scale: 0.84,
          opacity: 0,
          duration: 0.78,
          stagger: 0.055,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.agent-stage', start: 'top 78%', once: true },
        });

        // Capability cards
        document.querySelectorAll('.cap-card').forEach((card, i) => {
          gsap.from(card, {
            y: 42,
            opacity: 0,
            duration: 0.88,
            delay: i * 0.08,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
              onEnter: () => card.classList.add('is-revealed'),
            },
          });
        });

        // Selected work cards
        gsap.from('.work-card', {
          y: 56,
          opacity: 0,
          duration: 1.0,
          stagger: 0.14,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.work-grid', start: 'top 85%', once: true },
        });

        // Hairline rule draw
        document.querySelectorAll('.hairline-rule').forEach((rule) => {
          gsap.from(rule, {
            scaleX: 0,
            duration: 1.0,
            ease: 'expo.out',
            scrollTrigger: { trigger: rule, start: 'top 88%', once: true },
          });
        });

        // Experience & stats stagger
        gsap.from('.exp-row', {
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.exp-list', start: 'top 84%', once: true },
        });

        gsap.from('.stat-row', {
          y: 24,
          opacity: 0,
          duration: 0.78,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.stats-list', start: 'top 84%', once: true },
        });

        // Odometer count-ups
        document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          const target = Number(el.dataset.count);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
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

        gsap.from('.footer-ctas > *', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.footer-ctas', start: 'top 90%', once: true },
        });
      } else {
        document.querySelectorAll('.cap-card').forEach((c) => c.classList.add('is-revealed'));
      }
    });

    // Desktop 3D tilt, magnetic buttons & custom fluid cursor
    const cleanups: (() => void)[] = [];

    if (isFinePointer && !reducedMotion) {
      document.querySelectorAll<HTMLElement>('.work-card').forEach((card) => {
        const rx = gsap.quickTo(card, 'rotateX', { duration: 0.45, ease: 'power3.out' });
        const ry = gsap.quickTo(card, 'rotateY', { duration: 0.45, ease: 'power3.out' });
        gsap.set(card, { transformPerspective: 1100 });

        const onMove = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          rx(-((e.clientY - r.top) / r.height - 0.5) * 3.2);
          ry(((e.clientX - r.left) / r.width - 0.5) * 3.2);
        };
        const onLeave = () => {
          rx(0);
          ry(0);
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });

      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const mx = gsap.quickTo(el, 'x', { duration: 0.48, ease: 'power3.out' });
        const my = gsap.quickTo(el, 'y', { duration: 0.48, ease: 'power3.out' });
        const strength = Number(el.dataset.magnetic) || 0.25;

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          mx((e.clientX - (r.left + r.width / 2)) * strength);
          my((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const onLeave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.45)' });
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
        });
      });

      const dot = document.querySelector<HTMLElement>('.cursor-dot');
      const ring = document.querySelector<HTMLElement>('.cursor-ring');
      const label = document.querySelector<HTMLElement>('.cursor-label');

      if (dot && ring && label) {
        const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
        const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
        const rx = gsap.quickTo(ring, 'x', { duration: 0.26, ease: 'power3.out' });
        const ry = gsap.quickTo(ring, 'y', { duration: 0.26, ease: 'power3.out' });
        let visible = false;

        const onWindowMove = (e: PointerEvent) => {
          if (!visible) {
            visible = true;
            dot.style.opacity = '1';
            ring.style.opacity = '1';
          }
          dx(e.clientX);
          dy(e.clientY);
          rx(e.clientX);
          ry(e.clientY);

          const target = e.target as HTMLElement | null;
          const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
          if (cursorEl) {
            label.textContent = cursorEl.dataset.cursor || '';
            ring.classList.add('is-active');
          } else {
            ring.classList.remove('is-active');
          }
          const inSand = Boolean(target?.closest('.sand-surface'));
          ring.classList.toggle('is-light', inSand && !ring.classList.contains('is-active'));
        };

        const onDocLeave = () => {
          visible = false;
          dot.style.opacity = '0';
          ring.style.opacity = '0';
        };

        window.addEventListener('pointermove', onWindowMove);
        document.addEventListener('pointerleave', onDocLeave);
        cleanups.push(() => {
          window.removeEventListener('pointermove', onWindowMove);
          document.removeEventListener('pointerleave', onDocLeave);
        });
      }
    }

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (marqueeFn) gsap.ticker.remove(marqueeFn);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [onDepthChange]);

  return { scrollToTarget };
}

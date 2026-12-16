import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { oceanBridge } from '../state/oceanStore';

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
  onCobaltBandChange: (inCobalt: boolean) => void
) {
  const lenisRef = useRef<Lenis | null>(null);
  const heroRevealed = useRef(false);

  const scrollToTarget = useCallback((selector: string) => {
    if (selector === '#top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.15 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (scrollLocked) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, [scrollLocked]);

  // Hero entrance choreography
  useEffect(() => {
    if (!preloaderDone || heroRevealed.current) return;
    heroRevealed.current = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stmt = document.querySelector('.hero-statement');
    const words = splitWords(stmt);

    if (reduced) return;

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.pill-nav-wrap', { y: -22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, 0)
      .fromTo(words, { yPercent: 112 }, { yPercent: 0, duration: 0.92, stagger: 0.028 }, 0.08)
      .fromTo('.hero-actions > *', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 }, 0.36)
      .fromTo('.hero-bottom', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.48);
  }, [preloaderDone]);

  // Lenis + ScrollTrigger parallax + Adaptive Pill Nav + Custom Cursor + Magnetic
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
      lenisRef.current = lenis;
      lenis.on('scroll', () => ScrollTrigger.update());
      tickerFn = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          oceanBridge.scrollProgress = self.progress;
        },
      });

      const projBand = document.querySelector('.projects-band');
      if (projBand) {
        ScrollTrigger.create({
          trigger: projBand,
          start: 'top 12%',
          end: 'bottom 22%',
          onEnter: () => onCobaltBandChange(true),
          onLeave: () => onCobaltBandChange(false),
          onEnterBack: () => onCobaltBandChange(true),
          onLeaveBack: () => onCobaltBandChange(false),
        });
      }

      if (!reduced) {
        // Asymmetric vertical parallax scrub across project showcases (exact Vishal signature)
        document.querySelectorAll<HTMLElement>('.project-item').forEach((card, i) => {
          gsap.from(card, {
            y: 44,
            opacity: 0,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          });

          const shift = i % 2 === 0 ? -24 : 28;
          gsap.to(card, {
            y: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        });

        // Reveal editorial headings
        document.querySelectorAll('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.85,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        });

        // Hairline team grid stagger
        gsap.from('.team-cell', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.teams-grid', start: 'top 84%', once: true },
        });

        // Dark capabilities block rise
        gsap.from('.pillars-card', {
          y: 40,
          opacity: 0,
          duration: 0.95,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.pillars-card', start: 'top 84%', once: true },
        });
      }
    });

    const cleanups: (() => void)[] = [];

    if (isFinePointer && !reduced) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const mx = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
        const my = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
        const s = Number(el.dataset.magnetic) || 0.22;
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          mx((e.clientX - (r.left + r.width / 2)) * s);
          my((e.clientY - (r.top + r.height / 2)) * s);
        };
        const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.45)' });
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
        const rx = gsap.quickTo(ring, 'x', { duration: 0.24, ease: 'power3.out' });
        const ry = gsap.quickTo(ring, 'y', { duration: 0.24, ease: 'power3.out' });
        let visible = false;

        const onMove = (e: PointerEvent) => {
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
          const onDark = Boolean(target?.closest('.projects-band, .pillars-card'));
          ring.classList.toggle('on-dark', onDark);

          const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
          if (cursorEl) {
            label.textContent = cursorEl.dataset.cursor || '';
            ring.classList.add('is-active');
          } else {
            ring.classList.remove('is-active');
          }
        };

        const onLeave = () => {
          visible = false;
          dot.style.opacity = '0';
          ring.style.opacity = '0';
        };

        window.addEventListener('pointermove', onMove);
        document.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          window.removeEventListener('pointermove', onMove);
          document.removeEventListener('pointerleave', onLeave);
        });
      }
    }

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [onCobaltBandChange]);

  return { scrollToTarget };
}

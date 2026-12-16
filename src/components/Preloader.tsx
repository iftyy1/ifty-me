import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) {
      setHidden(true);
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setHidden(true),
    });

    tl.to('.preloader-rings .ring-outer', { strokeDashoffset: 0, duration: 0.55, ease: 'power3.inOut' }, 0)
      .to('.preloader-rings .ring-mid', { strokeDashoffset: 0, duration: 0.48, ease: 'power3.inOut' }, 0.06)
      .to('.preloader-rings .ring-core', { scale: 1, duration: 0.35, ease: 'back.out(2)' }, 0.16)
      .to(
        counter,
        {
          val: 100,
          duration: 0.58,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (countRef.current) {
              countRef.current.textContent = String(Math.round(counter.val)).padStart(2, '0');
            }
          },
        },
        0
      )
      .to('.preloader-inner', { y: -18, opacity: 0, duration: 0.28, ease: 'power3.in' }, 0.58)
      .to(
        rootRef.current,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.65,
          ease: 'expo.inOut',
          onStart: onComplete,
        },
        0.64
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div id="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader-inner">
        <svg className="preloader-rings" viewBox="0 0 108 108">
          <circle className="ring-outer" cx="54" cy="54" r="46" />
          <circle className="ring-mid" cx="54" cy="54" r="28" />
          <circle className="ring-core" cx="54" cy="54" r="6" />
        </svg>
        <div className="preloader-meta">
          <span>IFTY.ME</span>
          <span className="preloader-count" ref={countRef}>
            00
          </span>
        </div>
      </div>
    </div>
  );
};

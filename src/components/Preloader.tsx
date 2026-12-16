import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { oceanBridge } from '../state/oceanStore';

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
      onComplete: () => {
        setHidden(true);
        oceanBridge.triggerRipple(0, -3.5, 1.35);
      },
    });

    tl.to('.preloader-rings .ring-outer', { strokeDashoffset: 0, duration: 0.7, ease: 'power3.inOut' }, 0)
      .to('.preloader-rings .ring-mid', { strokeDashoffset: 0, duration: 0.62, ease: 'power3.inOut' }, 0.08)
      .to('.preloader-rings .ring-core', { scale: 1, duration: 0.42, ease: 'back.out(2.2)' }, 0.22)
      .to(
        counter,
        {
          val: 100,
          duration: 0.74,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (countRef.current) {
              countRef.current.textContent = String(Math.round(counter.val)).padStart(2, '0');
            }
          },
        },
        0
      )
      .to('.preloader-inner', { y: -22, opacity: 0, duration: 0.34, ease: 'power3.in' }, 0.74)
      .to(
        rootRef.current,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.72,
          ease: 'expo.inOut',
          onStart: onComplete,
        },
        0.8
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
          <span>IFTY.ME · SONAR INIT</span>
          <span className="preloader-count" ref={countRef}>
            00
          </span>
        </div>
      </div>
    </div>
  );
};

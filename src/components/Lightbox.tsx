import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TourSlide } from '../data/portfolio';

interface LightboxProps {
  slides: TourSlide[] | null;
  index: number;
  onStep: (delta: number) => void;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ slides, index, onStep, onClose }) => {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!slides) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slides, onClose, onStep]);

  const current = slides ? slides[index] : null;

  return (
    <div
      id="lightbox"
      className={current ? 'open' : ''}
      role="dialog"
      aria-modal="true"
      aria-label="Screenshot viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
        touchStartX.current = null;
      }}
    >
      <button type="button" className="lb-btn lb-close" aria-label="Close" onClick={onClose}>
        <X size={20} />
      </button>
      <button type="button" className="lb-btn lb-prev" aria-label="Previous" onClick={() => onStep(-1)}>
        <ChevronLeft size={22} />
      </button>
      {current && (
        <>
          <img src={current.src} alt={current.alt} />
          <p>{current.caption}</p>
        </>
      )}
      <button type="button" className="lb-btn lb-next" aria-label="Next" onClick={() => onStep(1)}>
        <ChevronRight size={22} />
      </button>
    </div>
  );
};

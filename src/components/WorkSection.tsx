import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy, type TourSlide } from '../data/portfolio';

interface WorkSectionProps {
  onOpenLightbox: (slides: TourSlide[], index: number) => void;
  onOpenCaseStudy: (id: 'naiyani' | 'teachn') => void;
}

const TOUR_MS = 5000;

const ProductCard: React.FC<{
  project: ProjectCaseStudy;
  onOpenLightbox: (slides: TourSlide[], index: number) => void;
  onOpenCaseStudy: (id: 'naiyani' | 'teachn') => void;
}> = ({ project, onOpenLightbox, onOpenCaseStudy }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [visible, setVisible] = useState(false);
  const [barKey, setBarKey] = useState(0);
  const tourRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) setStopped(true);

    if (!tourRef.current || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => setVisible(entries[0].isIntersecting),
      { threshold: 0.45 }
    );
    obs.observe(tourRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (stopped || !visible) {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    setBarKey((k) => k + 1);
    const id = window.setTimeout(() => {
      setActiveIdx((i) => (i + 1) % project.slides.length);
    }, TOUR_MS);
    return () => window.clearTimeout(id);
  }, [activeIdx, stopped, visible, project.slides.length]);

  const selectTab = (idx: number) => {
    setStopped(true);
    setPlaying(false);
    setActiveIdx((idx + project.slides.length) % project.slides.length);
  };

  const isDark = project.theme === 'dark';

  return (
    <article className={`work-card ${isDark ? 'work-card-dark' : 'work-card-light'}`}>
      <div
        ref={tourRef}
        className={`tour ${isDark ? 'tour-dark' : 'tour-light'} ${playing ? 'playing' : ''}`}
        style={{ '--tour-ms': `${TOUR_MS}ms` } as React.CSSProperties}
      >
        <div className="tour-tabs" role="tablist" aria-label={`${project.name} product tour`}>
          {project.slides.map((slide, idx) => (
            <button
              key={slide.label}
              type="button"
              role="tab"
              className="tour-tab"
              aria-selected={idx === activeIdx}
              tabIndex={idx === activeIdx ? 0 : -1}
              onClick={() => selectTab(idx)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  selectTab(activeIdx + 1);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  selectTab(activeIdx - 1);
                }
              }}
            >
              {slide.label}
              {idx === activeIdx && <span key={barKey} className="tour-bar" />}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="tour-stage"
          aria-label="Open screenshot full size"
          data-cursor="ZOOM"
          onClick={() => {
            setStopped(true);
            onOpenLightbox(project.slides, activeIdx);
          }}
        >
          {project.slides.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={idx === activeIdx ? 'on' : ''}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
          <span className="tour-zoom" aria-hidden="true">
            <Maximize2 size={14} />
          </span>
        </button>

        <p className="tour-cap" aria-live="polite">
          {project.slides[activeIdx].caption}
        </p>
      </div>

      <div className="work-body">
        <div className="work-body-top">
          <span className="work-role">{project.role}</span>
          <button
            type="button"
            className="case-study-pill"
            data-cursor="READ"
            onClick={() => onOpenCaseStudy(project.id)}
          >
            <span>Case study</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="work-tags">
          {project.badges.map((badge) => (
            <span key={badge} className="work-tag">
              {badge}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export const WorkSection: React.FC<WorkSectionProps> = ({
  onOpenLightbox,
  onOpenCaseStudy,
}) => {
  return (
    <section id="work" aria-labelledby="work-h" className="work-section">
      <div className="work-header">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Interactive Product Tours
          </p>
          <h2 id="work-h" className="section-title" data-split="scroll">
            Selected <em>work</em>
          </h2>
        </div>
        <p className="work-sub">
          An agentic research tool and a hybrid AI tutoring platform. Click any screen to zoom, or open the full case study.
        </p>
      </div>

      <div className="work-grid">
        {PROJECTS.map((project) => (
          <ProductCard
            key={project.id}
            project={project}
            onOpenLightbox={onOpenLightbox}
            onOpenCaseStudy={onOpenCaseStudy}
          />
        ))}
      </div>
    </section>
  );
};

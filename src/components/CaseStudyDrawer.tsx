import React, { useEffect, useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import { PROJECTS, type TourSlide } from '../data/portfolio';

interface CaseStudyDrawerProps {
  projectId: 'naiyani' | 'teachn' | null;
  onClose: () => void;
  onOpenLightbox: (slides: TourSlide[], index: number) => void;
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  projectId,
  onClose,
  onOpenLightbox,
}) => {
  const project = PROJECTS.find((p) => p.id === projectId) || null;
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setSlideIdx(0);
  }, [projectId]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} case study`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="case-drawer" data-lenis-prevent>
        <div className="case-drawer-head">
          <div>
            <span className="case-kicker">{project.role}</span>
            <h2>{project.title}</h2>
          </div>
          <button type="button" className="case-close" aria-label="Close case study" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Interactive Screenshot Strip */}
        <div className="case-media">
          <button
            type="button"
            className="case-stage"
            onClick={() => onOpenLightbox(project.slides, slideIdx)}
            aria-label="Inspect full size"
          >
            <img src={project.slides[slideIdx].src} alt={project.slides[slideIdx].alt} />
            <span className="case-zoom-tag">
              <Maximize2 size={13} /> Full screen
            </span>
          </button>
          <div className="case-thumbs">
            {project.slides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                className={`case-thumb ${i === slideIdx ? 'active' : ''}`}
                onClick={() => setSlideIdx(i)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="case-media-cap">{project.slides[slideIdx].caption}</p>
        </div>

        {/* Measurable Impact Strip */}
        <div className="case-impact-grid">
          {project.caseStudy.impact.map((imp) => (
            <div key={imp.metric} className="case-impact-card">
              <div className="case-impact-val">{imp.metric}</div>
              <div className="case-impact-lbl">{imp.label}</div>
            </div>
          ))}
        </div>

        {/* Narrative Sections */}
        <div className="case-body">
          <div className="case-block">
            <h3>The Challenge</h3>
            <p>{project.caseStudy.challenge}</p>
          </div>

          <div className="case-block">
            <h3>System Architecture</h3>
            <p>{project.caseStudy.architecture}</p>
          </div>

          <div className="case-block">
            <h3>Key Product &amp; Engineering Decisions</h3>
            <ul>
              {project.caseStudy.decisions.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="case-block">
            <h3>Stack</h3>
            <div className="case-stack">
              {project.caseStudy.stack.map((tech) => (
                <span key={tech} className="case-stack-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

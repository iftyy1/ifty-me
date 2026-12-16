import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.id]);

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
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="project-drawer" data-lenis-prevent>
        <div className="drawer-head">
          <div>
            <span className="drawer-kicker">
              {project.role} · {project.year}
            </span>
            <h2>{project.name}</h2>
          </div>
          <button type="button" className="drawer-close" aria-label="Close project" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="drawer-media">
          {project.slides && project.slides.length > 0 ? (
            <>
              <div className="drawer-slide-stage">
                <img src={project.slides[slideIdx].src} alt={project.slides[slideIdx].alt} />
              </div>
              <div className="drawer-slide-tabs">
                {project.slides.map((s, idx) => (
                  <button
                    key={s.label}
                    type="button"
                    className={`drawer-slide-tab ${idx === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <p style={{ margin: '10px 0 0', fontSize: 13.5, color: 'var(--ink-muted)' }}>
                {project.slides[slideIdx].caption}
              </p>
            </>
          ) : (
            <div style={{ borderRadius: 8, overflow: 'hidden' }}>
              <ProjectArtwork type={project.visualType} />
            </div>
          )}
        </div>

        <div className="drawer-body">
          {project.githubUrl && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sharp"
              >
                <Github size={15} />
                <span>View on GitHub</span>
                <span className="btn-sharp-icon">
                  <ArrowUpRight size={13} />
                </span>
              </a>
            </div>
          )}

          <div className="drawer-block">
            <h3>The Challenge</h3>
            <p>{project.challenge}</p>
          </div>

          <div className="drawer-block">
            <h3>What Was Built</h3>
            <p>{project.solution}</p>
          </div>

          <div className="drawer-block">
            <h3>Key Outcomes</h3>
            <ul>
              {project.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-block">
            <h3>Stack</h3>
            <div className="drawer-stack">
              {project.stack.map((tech) => (
                <span key={tech} className="drawer-tag">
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

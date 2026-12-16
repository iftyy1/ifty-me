import React, { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { PortfolioWorkItem } from '../data/portfolio';

interface ProjectDrawerProps {
  item: PortfolioWorkItem | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="project-drawer" data-lenis-prevent>
        <div className="drawer-head">
          <div>
            <span className="drawer-kicker">
              {item.badge} · {item.year}
            </span>
            <h2>{item.name}</h2>
            <p className="drawer-role">{item.role}</p>
          </div>
          <button type="button" className="drawer-close" aria-label="Close details" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="drawer-summary-banner">
          <p className="drawer-tagline">{item.tagline}</p>
          <div className="drawer-metrics">
            {item.metrics.map((m) => (
              <div key={m.label} className="drawer-metric">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="drawer-body">
          {item.githubUrl && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={item.githubUrl}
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
            <p>{item.challenge}</p>
          </div>

          <div className="drawer-block">
            <h3>What Was Built</h3>
            <p>{item.solution}</p>
          </div>

          <div className="drawer-block">
            <h3>Key Outcomes</h3>
            <ul>
              {item.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-block">
            <h3>Stack</h3>
            <div className="drawer-stack">
              {item.stack.map((tech) => (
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

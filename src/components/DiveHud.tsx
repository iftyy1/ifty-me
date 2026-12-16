import React from 'react';
import { X, ArrowUpRight, BookOpen } from 'lucide-react';
import type { DiveBeacon } from '../data/portfolio';

interface DiveHudProps {
  active: boolean;
  selectedBeacon: DiveBeacon | null;
  onExit: (jumpSelector?: string) => void;
  onOpenCaseStudy: (id: 'naiyani' | 'teachn') => void;
}

export const DiveHud: React.FC<DiveHudProps> = ({
  active,
  selectedBeacon,
  onExit,
  onOpenCaseStudy,
}) => {
  return (
    <div id="dive-hud" className={active ? 'is-open' : ''} aria-label="Interactive 3D Ocean Mode">
      <div className="dive-topbar">
        <div className="dive-badge">
          <span className="pulse-dot" aria-hidden="true" />
          <span>3D Ocean Explorer · R3F WebGL + Bloom</span>
        </div>
        <button type="button" id="dive-exit" className="dive-exit-btn" onClick={() => onExit()}>
          <span>Exit 3D</span>
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className={`beacon-drawer ${selectedBeacon ? 'open' : ''}`} aria-live="polite">
        {selectedBeacon && (
          <>
            <div className="beacon-drawer-tag">{selectedBeacon.tag}</div>
            <h3>{selectedBeacon.title}</h3>
            <p>{selectedBeacon.desc}</p>
            <div className="beacon-drawer-actions">
              {selectedBeacon.caseStudyId && (
                <button
                  type="button"
                  className="beacon-jump"
                  onClick={() => {
                    const id = selectedBeacon.caseStudyId!;
                    onExit();
                    setTimeout(() => onOpenCaseStudy(id), 220);
                  }}
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Open case study</span>
                </button>
              )}
              <button
                type="button"
                className={selectedBeacon.caseStudyId ? 'beacon-jump-secondary' : 'beacon-jump'}
                onClick={() => onExit(selectedBeacon.target)}
              >
                <span>Jump to section</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>

      <div className="dive-hint">
        Drag to orbit · Scroll to zoom · Click water for sonar ripples · Click 3D monoliths · ESC to exit
      </div>
    </div>
  );
};

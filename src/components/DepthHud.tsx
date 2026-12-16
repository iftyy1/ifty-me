import React from 'react';

interface DepthHudProps {
  meters: number;
  progress: number;
  activeZone: string;
  onSand: boolean;
  onJump: (selector: string) => void;
}

const NODES = [
  { target: '#top', label: 'Surface' },
  { target: '#agent', label: 'Agent' },
  { target: '#capabilities', label: 'Craft' },
  { target: '#work', label: 'Work' },
  { target: '#experience', label: 'Log' },
  { target: '#contact', label: 'Signal' },
];

export const DepthHud: React.FC<DepthHudProps> = ({
  meters,
  progress,
  activeZone,
  onSand,
  onJump,
}) => {
  return (
    <aside className={`depth-hud ${onSand ? 'on-sand' : ''}`} aria-label="Page depth navigation">
      <div className="depth-readout">
        DEPTH <span>{String(meters).padStart(3, '0')}m</span>
      </div>
      <div className="depth-track" aria-hidden="true">
        <div className="depth-fill" style={{ height: `${(progress * 100).toFixed(1)}%` }} />
      </div>
      <div className="depth-nodes">
        {NODES.map((node) => (
          <button
            key={node.target}
            type="button"
            className={`depth-node ${activeZone === node.target ? 'active' : ''}`}
            onClick={() => onJump(node.target)}
          >
            <span className="lbl">{node.label}</span>
            <span className="dot" />
          </button>
        ))}
      </div>
    </aside>
  );
};

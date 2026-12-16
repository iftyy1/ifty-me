import React from 'react';
import type { ProjectVisualType } from '../data/portfolio';

const RICE_HEAT = [
  0.25, 0.45, 0.72, 0.92, 0.85, 0.62, 0.4, 0.3,
  0.35, 0.65, 0.95, 0.88, 0.78, 0.55, 0.48, 0.28,
  0.52, 0.82, 0.9, 0.74, 0.68, 0.86, 0.64, 0.36,
  0.3, 0.58, 0.76, 0.84, 0.94, 0.72, 0.42, 0.22,
];

export const ProjectArtwork: React.FC<{ type: ProjectVisualType }> = ({ type }) => {
  switch (type) {
    case 'teachn':
      return (
        <div className="art-teachn">
          <div className="teachn-top">
            <span>TEACHN.IO · IB / IGCSE / A LEVELS</span>
            <span>0 → 1 · 500+ STUDENTS</span>
          </div>
          <div className="teachn-center">
            <div>
              <div className="teachn-headline">
                Socratic AI <em>&amp;</em> human mastery.
              </div>
              <p style={{ margin: '12px 0 0', fontSize: 13.5, lineHeight: 1.5, color: '#45544f', maxWidth: 320 }}>
                Multi-agent tutor with persistent student memory, official mark-scheme grading, and two-click human escalation.
              </p>
            </div>
            <div className="teachn-ring-box">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ecd296', letterSpacing: '0.1em' }}>
                NIO AGENT · MASTERY
              </div>
              <div style={{ fontSize: 38, fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1 }}>
                40<span style={{ fontSize: 20, color: '#ecd296' }}>%</span>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>
                Organic visitor-to-signup · HKD 230K+ raised
              </div>
            </div>
          </div>
          <div className="teachn-bottom">
            <span className="teachn-pill">PERSISTENT MEMORY</span>
            <span className="teachn-pill">FRUSTRATION DETECTION</span>
            <span className="teachn-pill">ZERO AD SPEND</span>
          </div>
        </div>
      );

    case 'cmpa':
      return (
        <div className="art-cmpa">
          <div className="cmpa-ring r3" />
          <div className="cmpa-ring r2" />
          <div className="cmpa-ring r1" />
          <span className="cmpa-pill top">EEG Alpha / Beta Fusion</span>
          <span className="cmpa-pill mid">Gaze-Free Top-K Attention</span>
          <span className="cmpa-pill bottom">24-Product Shelf Kinematics</span>
          <svg className="cmpa-wave" viewBox="0 0 320 44" fill="none">
            <path
              d="M0 24 Q18 6, 36 22 T72 20 T108 26 T144 10 T180 28 T216 14 T252 24 T288 18 T320 22"
              stroke="#ECD296"
              strokeWidth="1.6"
            />
            <path
              d="M0 28 Q22 38, 44 22 T88 26 T132 14 T176 30 T220 20 T264 32 T320 24"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.1"
            />
          </svg>
        </div>
      );

    case 'hireamind':
      return (
        <div className="art-hireamind">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ecd296', letterSpacing: '0.1em' }}>
            <span>INUMENT · B2B AI HIRING</span>
            <span>4 ENGINEERS + QA</span>
          </div>
          <div>
            <div style={{ fontSize: 28, fontWeight: 400, letterSpacing: '-0.035em', lineHeight: 1.12 }}>
              Hire-a-Mind
            </div>
            <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.68)', marginTop: 6 }}>
              Owned end to end from specs &amp; prototypes to production launch.
            </div>
          </div>
          <div className="hire-steps">
            <div className="hire-step">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ecd296' }}>01</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>Discovery &amp; PRDs</div>
            </div>
            <div className="hire-step active">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ecd296' }}>02</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>AI Evaluation</div>
            </div>
            <div className="hire-step">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ecd296' }}>03</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>UAT &amp; Launch</div>
            </div>
          </div>
        </div>
      );

    case 'trackeasy':
      return (
        <div className="art-trackeasy">
          <div className="mock-window">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ecd296' }}>
              <span>TRACK EASY · AI LEDGER</span>
              <span>NET MARGIN +28.4%</span>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.04em' }}>৳ 4,82,900</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.62)', marginTop: 2 }}>
                Monthly SME revenue · 312 orders synced with AI analytics
              </div>
            </div>
            <div className="mock-bars">
              {[42, 58, 49, 71, 64, 88, 76, 95, 82, 100].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      );

    case 'projectu':
      return (
        <div className="art-projectu">
          <div className="phone-shell">
            <div className="phone-notch" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 14, letterSpacing: '-0.02em' }}>Project U</strong>
              <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#a81c2e' }}>VERIFIED .EDU</span>
            </div>
            <div className="phone-card dark">
              <div style={{ fontSize: 10, opacity: 0.78, fontFamily: 'var(--font-mono)', color: '#ecd296' }}>
                CAMPUS FEED
              </div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 4 }}>
                Trusted student-only marketplace
              </div>
            </div>
            <div className="phone-card">
              <strong>Dorm &amp; Roommates</strong>
              <div style={{ fontSize: 11, color: '#586562', marginTop: 2 }}>Verified campus housing &amp; shares</div>
            </div>
            <div className="phone-card">
              <strong>Homemade Food &amp; Gear</strong>
              <div style={{ fontSize: 11, color: '#586562', marginTop: 2 }}>Peer textbooks, laptops &amp; meals</div>
            </div>
            <div className="phone-card">
              <strong>Student Openings</strong>
              <div style={{ fontSize: 11, color: '#586562', marginTop: 2 }}>TAships, internships &amp; campus gigs</div>
            </div>
          </div>
        </div>
      );

    case 'rice':
      return (
        <div className="art-rice">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ecd296' }}>
            <span>SATELLITE NDVI · EVI · GPP</span>
            <span>1,600 DISTRICT-YEARS</span>
          </div>
          <div className="rice-cells">
            {RICE_HEAT.map((v, i) => (
              <div
                key={i}
                className="rice-cell"
                style={{
                  background:
                    v > 0.75
                      ? `rgba(236, 210, 150, ${(0.35 + v * 0.55).toFixed(2)})`
                      : `rgba(38, 128, 98, ${(0.18 + v * 0.75).toFixed(2)})`,
                  border: '1px solid rgba(236, 210, 150, 0.14)',
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'rgba(244,239,228,0.8)' }}>
            <span>AUS SEASON MULTI-OUTPUT</span>
            <span>XGBOOST ENSEMBLE</span>
          </div>
        </div>
      );
  }
};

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
          <img
            src="work/teachn-learn.webp"
            alt="Teachn.io interactive IB Mathematics lesson"
            loading="eager"
            decoding="async"
          />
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
              stroke="#7DD3FC"
              strokeWidth="1.6"
            />
            <path
              d="M0 28 Q22 38, 44 22 T88 26 T132 14 T176 30 T220 20 T264 32 T320 24"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="1.1"
            />
          </svg>
        </div>
      );

    case 'spotter':
      return (
        <div className="art-spotter">
          <div className="spotter-grid" />
          <div className="spotter-hud">
            <span className="spotter-badge">MAPLIBRE GL · 0–48H CORRIDOR</span>
            <span>OSRM + OPEN-METEO</span>
          </div>
          <svg className="spotter-svg" viewBox="0 0 420 150" fill="none">
            <path
              d="M20 122 C95 110, 145 32, 228 46 C300 58, 342 26, 400 34"
              stroke="rgba(125,211,252,0.28)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M20 122 C95 110, 145 32, 228 46 C300 58, 342 26, 400 34"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M20 122 C110 130, 190 98, 274 92 C336 86, 366 54, 400 34"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.8"
              strokeDasharray="6 6"
            />
            <circle cx="20" cy="122" r="6" fill="#FFFFFF" />
            <circle cx="158" cy="54" r="5" fill="#38BDF8" />
            <circle cx="268" cy="52" r="5" fill="#7DD3FC" />
            <circle cx="400" cy="34" r="6" fill="#38BDF8" />
          </svg>
          <div className="spotter-hud">
            <span>ROUTE A · SAFEST ETA 14H 20M</span>
            <span>WIND RISK: LOW · 60FPS</span>
          </div>
        </div>
      );

    case 'trackeasy':
      return (
        <div className="art-trackeasy">
          <div className="mock-window">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: '#93c5fd' }}>
              <span>TRACK EASY · AI LEDGER</span>
              <span>NET MARGIN +28.4%</span>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.04em' }}>৳ 4,82,900</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.62)', marginTop: 2 }}>
                Monthly e-commerce revenue · 312 orders synced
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
              <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#0d43c4' }}>VERIFIED .EDU</span>
            </div>
            <div className="phone-card dark">
              <div style={{ fontSize: 10, opacity: 0.78, fontFamily: 'var(--font-mono)' }}>CAMPUS FEED</div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 4 }}>Trusted student-only marketplace</div>
            </div>
            <div className="phone-card">
              <strong>Dorm &amp; Roommates</strong>
              <div style={{ fontSize: 11, color: '#55637d', marginTop: 2 }}>Verified campus housing near BRACU &amp; DU</div>
            </div>
            <div className="phone-card">
              <strong>Homemade Food &amp; Gear</strong>
              <div style={{ fontSize: 11, color: '#55637d', marginTop: 2 }}>Peer textbooks, laptops &amp; tiffin orders</div>
            </div>
            <div className="phone-card">
              <strong>Student Openings</strong>
              <div style={{ fontSize: 11, color: '#55637d', marginTop: 2 }}>TAships, internships &amp; campus gigs</div>
            </div>
          </div>
        </div>
      );

    case 'rice':
      return (
        <div className="art-rice">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: '#7dd3fc' }}>
            <span>SATELLITE NDVI · EVI · GPP</span>
            <span>1,600 DISTRICT-YEARS</span>
          </div>
          <div className="rice-cells">
            {RICE_HEAT.map((v, i) => (
              <div
                key={i}
                className="rice-cell"
                style={{
                  background: `rgba(56, 189, 248, ${(0.12 + v * 0.78).toFixed(2)})`,
                  border: '1px solid rgba(186, 230, 253, 0.14)',
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'rgba(224,242,254,0.78)' }}>
            <span>AUS SEASON MULTI-OUTPUT</span>
            <span>XGBOOST ENSEMBLE</span>
          </div>
        </div>
      );

    case 'leftover':
      return (
        <div className="art-leftover">
          <div className="studio-screen">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#7dd3fc' }}>
              <span>INUMENT · HIRE-A-MIND</span>
              <span>LEFTOVER.TECH</span>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 400, letterSpacing: '-0.035em', lineHeight: 1.12 }}>
                End-to-end B2B AI hiring &amp; studio web products.
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.62)', marginTop: 10 }}>
                Owned from specs &amp; prototypes through production launch with 4 engineers &amp; QA.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: 10 }}>
              <span style={{ padding: '5px 9px', borderRadius: 4, background: 'rgba(56,189,248,0.16)', color: '#bae6fd' }}>
                PRODUCT LEADERSHIP
              </span>
              <span style={{ padding: '5px 9px', borderRadius: 4, background: 'rgba(255,255,255,0.08)', color: '#fff' }}>
                NEXT.JS + CLOUDFLARE
              </span>
            </div>
          </div>
        </div>
      );
  }
};

import React, { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { OceanCanvas } from './three/OceanCanvas';
import { Preloader } from './components/Preloader';
import { DepthHud } from './components/DepthHud';
import { DiveHud } from './components/DiveHud';
import { AgentSection } from './components/AgentSection';
import { WorkSection } from './components/WorkSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { Lightbox } from './components/Lightbox';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';
import { CAPABILITIES, EXPERIENCE, STATS, type DiveBeacon, type TourSlide } from './data/portfolio';
import { oceanBridge } from './state/oceanStore';
import { oceanAudio } from './utils/audio';

function formatDhakaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Dhaka',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return 'UTC+6';
  }
}

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [diveMode, setDiveMode] = useState(false);
  const [selectedBeacon, setSelectedBeacon] = useState<DiveBeacon | null>(null);
  const [caseStudyId, setCaseStudyId] = useState<'naiyani' | 'teachn' | null>(null);
  const [lightboxState, setLightboxState] = useState<{ slides: TourSlide[]; index: number } | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [dhakaTime, setDhakaTime] = useState(formatDhakaTime);

  const [depthState, setDepthState] = useState({
    meters: 0,
    progress: 0,
    activeZone: '#top',
    onSand: false,
  });

  const handleDepthChange = useCallback(
    (meters: number, progress: number, activeZone: string, onSand: boolean) => {
      setDepthState((prev) =>
        prev.meters === meters && prev.activeZone === activeZone && prev.onSand === onSand
          ? prev
          : { meters, progress, activeZone, onSand }
      );
    },
    []
  );

  const scrollLocked = diveMode || Boolean(caseStudyId) || Boolean(lightboxState);
  const { scrollToTarget } = usePortfolioMotion(preloaderDone, scrollLocked, handleDepthChange);

  useEffect(() => {
    document.body.classList.toggle('dive-mode', diveMode);
    return () => document.body.classList.remove('dive-mode');
  }, [diveMode]);

  // ESC exits Dive 3D Mode when no modal is above it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && diveMode && !caseStudyId && !lightboxState) {
        setDiveMode(false);
        setSelectedBeacon(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [diveMode, caseStudyId, lightboxState]);

  // Live Dhaka clock
  useEffect(() => {
    const id = window.setInterval(() => setDhakaTime(formatDhakaTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const enterDive = () => {
    setSelectedBeacon(null);
    setDiveMode(true);
    oceanBridge.triggerRipple(0, -3.5, 1.5);
    oceanAudio.playSonarPing(480);
  };

  const exitDive = (jumpSelector?: string) => {
    setDiveMode(false);
    setSelectedBeacon(null);
    if (jumpSelector) {
      setTimeout(() => scrollToTarget(jumpSelector), 240);
    }
  };

  const handleToggleSound = () => {
    const next = oceanAudio.toggle();
    setSoundOn(next);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    scrollToTarget(selector);
  };

  const handleOpenLightbox = (slides: TourSlide[], index: number) => {
    setLightboxState({ slides, index });
  };

  const handleStepLightbox = (delta: number) => {
    setLightboxState((prev) =>
      prev ? { ...prev, index: (prev.index + delta + prev.slides.length) % prev.slides.length } : null
    );
  };

  return (
    <>
      {/* Persistent React Three Fiber Ocean World + Selective Bloom */}
      <OceanCanvas
        diveMode={diveMode}
        selectedBeaconId={selectedBeacon?.id ?? null}
        onSelectBeacon={(b) => setSelectedBeacon(b)}
      />
      <div className="grain-overlay" aria-hidden="true" />

      {/* Concentric Sonar Preloader */}
      <Preloader onComplete={() => setPreloaderDone(true)} />

      {/* Custom Fluid Cursor (Desktop Fine Pointer) */}
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true">
        <span className="cursor-label" />
      </div>

      {/* Right-Edge Sonar Depth Telemetry HUD */}
      <DepthHud
        meters={depthState.meters}
        progress={depthState.progress}
        activeZone={depthState.activeZone}
        onSand={depthState.onSand}
        onJump={scrollToTarget}
      />

      {/* Interactive 3D Dive Mode HUD */}
      <DiveHud
        active={diveMode}
        selectedBeacon={selectedBeacon}
        onExit={exitDive}
        onOpenCaseStudy={(id) => setCaseStudyId(id)}
      />

      {/* Main Editorial Portfolio Shell */}
      <div id="page-shell">
        <nav aria-label="Main" className="site-nav">
          <div className="site-nav-inner">
            <a href="#top" className="logo" data-magnetic="0.2" onClick={(e) => handleNavClick(e, '#top')}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
                <circle cx="13" cy="13" r="11" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
                <circle cx="13" cy="13" r="5.5" fill="none" stroke="#F2E3C6" strokeWidth="2.2" />
                <circle cx="13" cy="13" r="1.9" fill="#FFFFFF" />
              </svg>
              Ifty
            </a>

            <div className="nav-links">
              <a href="#work" className="nav-link" onClick={(e) => handleNavClick(e, '#work')}>
                Work
              </a>
              <a href="#agent" className="nav-link" onClick={(e) => handleNavClick(e, '#agent')}>
                Ask my agent
              </a>
              <a href="#experience" className="nav-link" onClick={(e) => handleNavClick(e, '#experience')}>
                Experience
              </a>
              <a href="#contact" className="nav-link" onClick={(e) => handleNavClick(e, '#contact')}>
                Contact
              </a>
            </div>

            <div className="nav-actions">
              <button
                type="button"
                className={`btn-sound ${soundOn ? 'is-on' : ''}`}
                aria-pressed={soundOn}
                aria-label={soundOn ? 'Mute ocean ambience' : 'Enable ocean ambience'}
                title={soundOn ? 'Ocean audio ON' : 'Ocean audio OFF'}
                onClick={handleToggleSound}
              >
                {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>
              <button
                type="button"
                id="dive-toggle"
                className="btn-dive"
                data-magnetic="0.22"
                data-cursor="3D"
                onClick={enterDive}
              >
                <span className="orb" aria-hidden="true" />
                <span className="dive-txt">Dive 3D</span>
              </button>
              <a
                href="resume.pdf"
                className="btn-nav-outline"
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="0.2"
              >
                Résumé
              </a>
              <a
                href="mailto:arifinhudaifty@gmail.com"
                className="btn-nav-solid"
                data-magnetic="0.25"
                data-cursor="MAIL"
              >
                Hire me
              </a>
            </div>
          </div>
        </nav>

        {/* Full-Viewport Ocean Surface Hero */}
        <header id="top" className="hero-header">
          <div className="hero-inner">
            <p className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              Open to remote AI product roles
            </p>

            <h1 className="hero-title" data-split="hero">
              I turn <em>LLMs</em> into products people <em>use</em>
            </h1>

            <p className="hero-sub">
              AI product manager and engineer in Dhaka. Nearly 3 years taking AI products from discovery to launch, from multi-agent systems to Stripe billing.
            </p>

            <div className="hero-cta-row">
              <a
                href="#work"
                className="cta-btn cta-primary"
                data-magnetic="0.28"
                data-cursor="WORK"
                onClick={(e) => handleNavClick(e, '#work')}
              >
                <span>See my work</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#agent"
                className="cta-btn cta-secondary"
                data-magnetic="0.28"
                data-cursor="ASK"
                onClick={(e) => handleNavClick(e, '#agent')}
              >
                <span>Ask my agent</span>
              </a>
              <button
                type="button"
                id="hero-dive-btn"
                className="cta-btn cta-ghost-3d"
                data-magnetic="0.24"
                data-cursor="ORBIT"
                onClick={enterDive}
              >
                <span>Explore 3D ocean</span>
                <span aria-hidden="true">◎</span>
              </button>
            </div>
          </div>

          <div className="hero-telemetry">
            <span>23.81°N 90.41°E · DHAKA · UTC+6</span>
            <span className="hero-scroll-cue">
              <span>Scroll to dive</span>
              <span className="scroll-line" aria-hidden="true" />
            </span>
            <span>CLICK OCEAN TO SEND RIPPLES</span>
          </div>
        </header>

        {/* Curved Coastal Shore Crest */}
        <div className="shore-crest" aria-hidden="true">
          <svg viewBox="0 0 1440 140" preserveAspectRatio="none">
            <path d="M0,115 Q720,-22 1440,115 L1440,142 L0,142 Z" fill="#F2E3C6" />
          </svg>
        </div>

        {/* Coastal Sand Editorial Surface */}
        <main className="sand-surface">
          {/* Kinetic Velocity-Reactive Brand Strip */}
          <section aria-labelledby="built-h" className="built-section">
            <div className="built-header">
              <h2 id="built-h" className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Where I&apos;ve built
              </h2>
              <span className="eyebrow">0 → 1 AI PRODUCTS · REMOTE GLOBALLY</span>
            </div>

            <div className="built-marquee" aria-label="Companies and products built: Inument, Naiyani, Teachn.io">
              {[0, 1].map((dup) => (
                <div key={dup} className="marquee-track" aria-hidden={dup === 1}>
                  <span className="marquee-item">
                    Inument <span className="marquee-sep" aria-hidden="true" />
                  </span>
                  <span className="marquee-item italic-accent">
                    Naiyani <span className="marquee-sep" aria-hidden="true" />
                  </span>
                  <span className="marquee-item">
                    Teachn.io <span className="marquee-sep" aria-hidden="true" />
                  </span>
                  <span className="marquee-item italic-accent">
                    Hire-a-Mind <span className="marquee-sep" aria-hidden="true" />
                  </span>
                  <span className="marquee-item">
                    Inument <span className="marquee-sep" aria-hidden="true" />
                  </span>
                  <span className="marquee-item italic-accent">
                    Naiyani <span className="marquee-sep" aria-hidden="true" />
                  </span>
                  <span className="marquee-item">
                    Teachn.io <span className="marquee-sep" aria-hidden="true" />
                  </span>
                  <span className="marquee-item italic-accent">
                    Hire-a-Mind <span className="marquee-sep" aria-hidden="true" />
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Ask My Agent */}
          <AgentSection />

          {/* Capabilities */}
          <section id="capabilities" aria-labelledby="cap-h" className="cap-section">
            <div className="section-intro-center">
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 12 12" style={{ margin: '0 auto 16px' }}>
                <path d="M6 0l1.5 4.5L12 6 7.5 7.5 6 12 4.5 7.5 0 6l4.5-1.5z" fill="#0B3AA4" />
              </svg>
              <h2 id="cap-h" className="section-title" data-split="scroll">
                Agents, platforms and the <em>product</em> around them
              </h2>
              <p className="section-sub">
                I work across product, engineering and growth. One owner from discovery to launch.
              </p>
            </div>

            <div className="cap-grid">
              {CAPABILITIES.map((cap) => (
                <div key={cap.num} className="cap-card">
                  <span className="cap-num">{cap.kicker}</span>
                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>
                  <span className="cap-watermark" aria-hidden="true">
                    {cap.num}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Work + Product Tours + Case Study Deep Dives */}
          <WorkSection
            onOpenLightbox={handleOpenLightbox}
            onOpenCaseStudy={(id) => setCaseStudyId(id)}
          />

          {/* Experience & By The Numbers */}
          <section id="experience" aria-labelledby="exp-h" className="exp-section">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Career Log
              </p>
              <h2 id="exp-h" className="exp-col-title" data-split="scroll">
                Experience
              </h2>
              <div className="hairline-rule" aria-hidden="true" />

              <div className="exp-list">
                {EXPERIENCE.map((row) => (
                  <div key={row.role} className="exp-row">
                    <span className="exp-date">{row.date}</span>
                    <div>
                      <div className="exp-role">{row.role}</div>
                      {row.desc && <p className="exp-desc">{row.desc}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside aria-labelledby="rec-h">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Impact Telemetry
              </p>
              <h2 id="rec-h" className="exp-col-title" data-split="scroll">
                By the numbers
              </h2>
              <div className="hairline-rule" aria-hidden="true" />

              <ul className="stats-list">
                {STATS.map((stat) => (
                  <li key={stat.fallback} className="stat-row">
                    <svg className="stat-icon" aria-hidden="true" width="20" height="20" viewBox="0 0 18 18">
                      <circle cx="9" cy="9" r="8" fill="#0B3AA4" />
                      <path
                        d="M5.6 9.2l2.3 2.3 4.6-4.8"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div>
                      <div className="stat-value">
                        {stat.count !== null ? (
                          <>
                            <span
                              data-count={stat.count}
                              data-prefix={stat.prefix}
                              data-suffix={stat.suffix}
                            >
                              {stat.prefix}
                              {stat.count.toLocaleString('en-US')}
                              {stat.suffix}
                            </span>
                            {stat.tail}
                          </>
                        ) : (
                          stat.fallback
                        )}
                      </div>
                      <div className="stat-sub">{stat.sub}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </section>
        </main>

        {/* Smooth Curved Return into Abyssal Live 3D Ocean */}
        <div className="abyss-transition" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,0 L1440,0 L1440,28 Q720,136 0,28 Z" fill="#F2E3C6" />
          </svg>
        </div>

        {/* Abyssal Ocean Footer */}
        <footer id="contact" className="site-footer">
          <svg className="footer-sonar-svg" aria-hidden="true" viewBox="0 0 1440 520">
            <ellipse cx="720" cy="480" rx="260" ry="88" strokeWidth="2" strokeDasharray="58 14 9 18" />
            <ellipse cx="720" cy="480" rx="420" ry="142" strokeWidth="2" strokeDasharray="96 18 13 24" />
            <ellipse cx="720" cy="480" rx="600" ry="203" strokeWidth="2" strokeDasharray="140 22 17 28" />
            <ellipse cx="720" cy="480" rx="790" ry="268" strokeWidth="2" strokeDasharray="186 28 21 36" />
          </svg>

          <div className="footer-inner">
            <p className="eyebrow eyebrow-center" style={{ color: 'var(--sand)' }}>
              <span className="eyebrow-dot" style={{ background: 'var(--sand)' }} aria-hidden="true" />
              Start a Conversation
            </p>

            <h2 className="footer-title" data-split="scroll">
              Let&apos;s ship your <em>AI product</em>
            </h2>

            <p className="footer-sub">
              Open to remote AI Product Manager, AI Product Engineer and Product Engineer roles, plus freelance AI product work.
            </p>

            <div className="footer-ctas">
              <a
                href="https://calendly.com/arifinhudaifty/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn footer-cta-white"
                data-magnetic="0.26"
                data-cursor="CALL"
              >
                Book a 30-min call
              </a>
              <a
                href="mailto:arifinhudaifty@gmail.com"
                className="cta-btn footer-cta-sand"
                data-magnetic="0.26"
                data-cursor="MAIL"
              >
                arifinhudaifty@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/arifinhudaifty"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn footer-cta-outline"
                data-magnetic="0.22"
              >
                LinkedIn
              </a>
              <a
                href="resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn footer-cta-outline"
                data-magnetic="0.22"
              >
                Résumé (PDF)
              </a>
            </div>
          </div>

          <div className="footbar">
            <span>Arifin Huda Ifty · Dhaka, Bangladesh</span>
            <span>
              Local time in Dhaka: <span id="dhaka">{dhakaTime}</span>
            </span>
            <span>© 2026</span>
          </div>
        </footer>
      </div>

      {/* Editorial Case Study Deep-Dive Drawer */}
      <CaseStudyDrawer
        projectId={caseStudyId}
        onClose={() => setCaseStudyId(null)}
        onOpenLightbox={handleOpenLightbox}
      />

      {/* Full-Screen Product Tour Lightbox */}
      <Lightbox
        slides={lightboxState?.slides ?? null}
        index={lightboxState?.index ?? 0}
        onStep={handleStepLightbox}
        onClose={() => setLightboxState(null)}
      />
    </>
  );
};

import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { HeroOcean3D } from './three/HeroOcean3D';
import { Preloader } from './components/Preloader';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ContactSection } from './components/ContactSection';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';
import {
  FAQS,
  HERO_FEATURED,
  HIGHLIGHTS,
  PILLARS,
  PROJECTS,
  TEAMS_GRID,
  type PortfolioProject,
} from './data/portfolio';

function getDhakaTime(): string {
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [onCobalt, setOnCobalt] = useState(false);
  const [tickerIdx, setTickerIdx] = useState(0);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [pillarIdx, setPillarIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [dhaka, setDhaka] = useState(getDhakaTime);

  const handleCobaltChange = useCallback((v: boolean) => setOnCobalt(v), []);
  const { scrollToTarget } = usePortfolioMotion(
    preloaderDone,
    Boolean(activeProject),
    handleCobaltChange
  );

  // Auto-cycle hero bottom-left project preview ticker (Vishal signature)
  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((i) => (i + 1) % HERO_FEATURED.length);
    }, 4400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setDhaka(getDhakaTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const jumpTo = (selector: string) => {
    setMenuOpen(false);
    scrollToTarget(selector);
  };

  const featured = HERO_FEATURED[tickerIdx];
  const currentHighlight = HIGHLIGHTS[highlightIdx];
  const currentPillar = PILLARS[pillarIdx];

  const row1 = [PROJECTS[0], PROJECTS[1]]; // Teachn.io (wide), CMPA-Net (tall)
  const row2 = [PROJECTS[2], PROJECTS[3]]; // Spotter (med), Track Easy (wide)
  const row3 = [PROJECTS[4], PROJECTS[5]]; // Project U (tall), Aus Rice Yield (med)
  const row4 = [PROJECTS[6]]; // Hire-a-Mind & Leftover

  return (
    <>
      <Preloader onComplete={() => setPreloaderDone(true)} />

      {/* Custom Fluid Cursor */}
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true">
        <span className="cursor-label" />
      </div>

      {/* Vishal-Style Compact Centered Floating Pill Navbar */}
      <nav className="pill-nav-wrap" aria-label="Main">
        <div className={`pill-nav ${onCobalt ? 'on-cobalt' : ''}`}>
          <a
            href="#top"
            className="pill-brand"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('#top');
            }}
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 26 26">
              <circle cx="13" cy="13" r="10.5" fill="none" stroke="currentColor" strokeWidth="2.3" />
              <circle cx="13" cy="13" r="5" fill="none" stroke="currentColor" strokeWidth="2.1" />
              <circle cx="13" cy="13" r="1.8" fill="currentColor" />
            </svg>
            <span>Ifty</span>
          </a>

          <span className="pill-status">AI Product &amp; Eng</span>

          <button
            type="button"
            className={`pill-menu-btn ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="burger-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        {menuOpen && (
          <div className="pill-dropdown">
            <a
              href="#work"
              className="pill-drop-link"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#work');
              }}
            >
              <span>Projects</span>
              <span className="pill-drop-meta">01</span>
            </a>
            <a
              href="#highlights"
              className="pill-drop-link"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#highlights');
              }}
            >
              <span>Impact &amp; Proof</span>
              <span className="pill-drop-meta">02</span>
            </a>
            <a
              href="#capabilities"
              className="pill-drop-link"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#capabilities');
              }}
            >
              <span>What I make</span>
              <span className="pill-drop-meta">03</span>
            </a>
            <a
              href="#faq"
              className="pill-drop-link"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#faq');
              }}
            >
              <span>FAQ</span>
              <span className="pill-drop-meta">04</span>
            </a>
            <a
              href="#contact"
              className="pill-drop-link"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#contact');
              }}
            >
              <span>Contact &amp; AI Agent</span>
              <span className="pill-drop-meta">05</span>
            </a>
            <div className="pill-drop-footer">
              <span>Dhaka · {dhaka}</span>
              <div className="pill-drop-socials">
                <a href="https://github.com/iftyy1" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/arifinhudaifty" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href="resume.pdf" target="_blank" rel="noopener noreferrer">
                  Résumé
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Sunlit Sea-Mist Hero with Dappled Water Shadows & Three.js Cobalt Glass Sculpture */}
      <header id="top" className="hero">
        <div className="hero-sunbeams" aria-hidden="true" />
        <HeroOcean3D />

        <div className="hero-main">
          <h1 className="hero-statement">
            Arifin Huda Ifty is an AI product manager and engineer turning LLMs into{' '}
            <span className="text-ocean-grad">
              products people use, with a soft spot for agentic systems
            </span>
          </h1>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-sharp"
              data-magnetic="0.22"
              data-cursor="WORK"
              onClick={() => jumpTo('#work')}
            >
              <span>See the work</span>
              <span className="btn-sharp-icon">
                <ArrowUpRight size={13} />
              </span>
            </button>
            <button
              type="button"
              className="hero-ghost-link"
              onClick={() => jumpTo('#contact')}
            >
              Ask my AI agent
            </button>
          </div>
        </div>

        <div className="hero-bottom">
          <button
            type="button"
            className="hero-ticker"
            data-cursor="VIEW"
            onClick={() => {
              const found = PROJECTS.find((p) => p.id === featured.id);
              if (found) setActiveProject(found);
            }}
          >
            <div className="hero-ticker-row">
              <div className="hero-ticker-thumb">
                {featured.thumb ? (
                  <img src={featured.thumb} alt={featured.name} />
                ) : (
                  <div className="hero-ticker-mini">{featured.name.slice(0, 6)}</div>
                )}
              </div>
              <div>
                <div className="hero-ticker-name">{featured.name}</div>
                <div className="hero-ticker-sub">{featured.subtitle}</div>
              </div>
            </div>
            <div className="hero-ticker-bars" aria-hidden="true">
              {HERO_FEATURED.map((item, i) => (
                <div
                  key={item.id}
                  className={`ticker-seg ${i < tickerIdx ? 'done' : ''} ${i === tickerIdx ? 'active' : ''}`}
                >
                  <div key={`${i}-${tickerIdx}`} className="ticker-seg-fill" />
                </div>
              ))}
            </div>
          </button>

          <span className="hero-loc">Dhaka · UTC+6 · Open to remote AI roles</span>
        </div>
      </header>

      {/* Bold Royal Cobalt Ocean Asymmetric Project Gallery (Zero Naiyani Images) */}
      <section id="work" className="projects-band" aria-labelledby="projects-h">
        <div className="projects-head">
          <div>
            <p className="projects-kicker">Selected Products &amp; GitHub Engineering</p>
            <h2 id="projects-h" className="projects-title">
              Projects
            </h2>
          </div>
          <span className="projects-count">01 — 07 · CLICK ANY PROJECT TO INSPECT</span>
        </div>

        <div className="gallery-flow">
          {/* Row 1: Teachn.io (wide) + CMPA-Net (tall, offset down) */}
          <div className="gallery-row gallery-row-1">
            {row1.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className={`project-item ${idx === 1 ? 'offset-down' : ''}`}
                data-cursor="OPEN"
                onClick={() => setActiveProject(proj)}
              >
                <div className="project-frame">
                  <div className="project-frame-inner">
                    <ProjectArtwork type={proj.visualType} />
                  </div>
                </div>
                <div className="project-meta">
                  <div className="project-meta-top">
                    <h3 className="project-name">{proj.name}</h3>
                    <span className="project-cat">{proj.category}</span>
                  </div>
                  <p className="project-desc">{proj.shortDesc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Row 2: Spotter (medium, offset) + Track Easy (wide) */}
          <div className="gallery-row gallery-row-2">
            {row2.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className={`project-item ${idx === 0 ? 'offset-mid' : ''}`}
                data-cursor="OPEN"
                onClick={() => setActiveProject(proj)}
              >
                <div className="project-frame">
                  <div className="project-frame-inner">
                    <ProjectArtwork type={proj.visualType} />
                  </div>
                </div>
                <div className="project-meta">
                  <div className="project-meta-top">
                    <h3 className="project-name">{proj.name}</h3>
                    <span className="project-cat">{proj.category}</span>
                  </div>
                  <p className="project-desc">{proj.shortDesc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Row 3: Project U (tall phone frame) + Aus Rice Yield (medium, offset down) */}
          <div className="gallery-row gallery-row-1">
            {row3.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className={`project-item ${idx === 1 ? 'offset-down' : ''}`}
                data-cursor="OPEN"
                onClick={() => setActiveProject(proj)}
              >
                <div className="project-frame">
                  <div className="project-frame-inner">
                    <ProjectArtwork type={proj.visualType} />
                  </div>
                </div>
                <div className="project-meta">
                  <div className="project-meta-top">
                    <h3 className="project-name">{proj.name}</h3>
                    <span className="project-cat">{proj.category}</span>
                  </div>
                  <p className="project-desc">{proj.shortDesc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Row 4: Hire-a-Mind & Leftover transitioning smoothly back onto pale sea-mist paper */}
          <div className="gallery-row gallery-row-4">
            {row4.map((proj) => (
              <button
                key={proj.id}
                type="button"
                className="project-item"
                data-cursor="OPEN"
                onClick={() => setActiveProject(proj)}
              >
                <div className="project-frame">
                  <div className="project-frame-inner">
                    <ProjectArtwork type={proj.visualType} />
                  </div>
                </div>
                <div className="project-meta">
                  <div className="project-meta-top">
                    <h3 className="project-name">{proj.name}</h3>
                    <span className="project-cat">{proj.category}</span>
                  </div>
                  <p className="project-desc">{proj.shortDesc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Proof & Impact Counter Carousel (Exact Vishal 1/4 + Square Black Arrows) */}
      <section id="highlights" className="highlights-section" aria-label="Impact highlights">
        <div className="highlights-grid">
          <div className="carousel-controls">
            <button
              type="button"
              className="sq-btn"
              aria-label="Previous highlight"
              onClick={() => setHighlightIdx((i) => (i - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length)}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="sq-btn"
              aria-label="Next highlight"
              onClick={() => setHighlightIdx((i) => (i + 1) % HIGHLIGHTS.length)}
            >
              <ArrowRight size={16} />
            </button>
          </div>

          <div data-reveal>
            <div className="carousel-top">
              <span className="carousel-count">
                {highlightIdx + 1} / {HIGHLIGHTS.length}
              </span>
              <span>Shipped outcomes across the products I build:</span>
            </div>
            <blockquote className="carousel-quote">{currentHighlight.quote}</blockquote>
            <div className="carousel-author">
              <strong>{currentHighlight.meta}</strong>
              <span>{currentHighlight.detail}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4x2 Hairline Shipped & Teams Grid */}
      <section className="teams-section" aria-labelledby="teams-h">
        <div className="teams-head" data-reveal>
          <h2 id="teams-h" className="teams-title">
            Trusted by the teams
            <br />
            <span className="text-ocean-grad">I build with</span>
          </h2>
          <button
            type="button"
            className="btn-sharp"
            data-magnetic="0.2"
            onClick={() => jumpTo('#contact')}
          >
            <span>Start a project</span>
            <span className="btn-sharp-icon">
              <ArrowUpRight size={13} />
            </span>
          </button>
        </div>

        <div className="teams-grid">
          {TEAMS_GRID.map((item) =>
            item.style === 'muted-cta' ? (
              <button
                key={item.name}
                type="button"
                className="team-cell muted-cta"
                style={{ background: 'transparent', borderTop: 0, borderLeft: 0 }}
                onClick={() => jumpTo('#contact')}
              >
                {item.name}
              </button>
            ) : (
              <div key={item.name} className={`team-cell ${item.style}`}>
                {item.name}
              </div>
            )
          )}
        </div>
      </section>

      {/* Dark Rounded Editorial Block ("What I make, end to end") */}
      <section id="capabilities" className="pillars-wrap" aria-labelledby="pillars-h">
        <div className="pillars-card">
          <div>
            <h2 id="pillars-h" className="pillars-heading">
              What I make,
              <span className="accent">end to end</span>
            </h2>
          </div>

          <div className="pillars-list" role="tablist" aria-label="Core capabilities">
            {PILLARS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === pillarIdx}
                className={`pillar-btn ${idx === pillarIdx ? 'active' : ''}`}
                onClick={() => setPillarIdx(idx)}
                onMouseEnter={() => setPillarIdx(idx)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="pillar-panel" aria-live="polite">
            <div>
              <div className="pillar-metric">{currentPillar.metric}</div>
              <h3>{currentPillar.headline}</h3>
              <p>{currentPillar.desc}</p>
            </div>
            <div className="pillar-tags">
              {currentPillar.tags.map((tag) => (
                <span key={tag} className="pillar-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Hairline FAQ Accordion */}
      <section id="faq" className="faq-section" aria-labelledby="faq-h">
        <h2 id="faq-h" className="faq-title" data-reveal>
          FAQ
        </h2>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-chev" aria-hidden="true">
                    <ChevronRight size={15} />
                  </span>
                </button>
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Split "Where it starts" Contact + Live AI Agent */}
      <ContactSection />

      {/* Minimal Studio Footer Strip */}
      <footer className="site-footbar">
        <span>Arifin Huda Ifty · Dhaka, Bangladesh</span>
        <span>
          Local time in Dhaka: <span id="dhaka">{dhaka}</span>
        </span>
        <span>© 2026 ifty.me</span>
      </footer>

      {/* Project Inspection Drawer */}
      <ProjectDrawer project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
};

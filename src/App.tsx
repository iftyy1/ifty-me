import React, { useCallback, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Github } from 'lucide-react';
import { WinterHero3D } from './three/WinterHero3D';
import { Preloader } from './components/Preloader';
import { FestiveSnoopy } from './components/FestiveSnoopy';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ContactSection } from './components/ContactSection';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';
import {
  FAQS,
  FUN_PROJECTS,
  HIGHLIGHTS,
  ML_EXPERIMENTS,
  PRODUCTS,
  type PortfolioWorkItem,
} from './data/portfolio';

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [onPine, setOnPine] = useState(false);
  const [activeItem, setActiveItem] = useState<PortfolioWorkItem | null>(null);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleBandChange = useCallback((v: boolean) => setOnPine(v), []);
  const { scrollToTarget } = usePortfolioMotion(
    preloaderDone,
    Boolean(activeItem),
    handleBandChange
  );

  const jumpTo = (selector: string) => {
    setMenuOpen(false);
    scrollToTarget(selector);
  };

  const currentHighlight = HIGHLIGHTS[highlightIdx];
  const flagshipProduct = PRODUCTS[0]; // Teachn.io (Co-founded)
  const otherProducts = PRODUCTS.slice(1); // Hire-a-Mind (Inument), Naiyani (Former)

  return (
    <>
      <Preloader onComplete={() => setPreloaderDone(true)} />

      {/* Custom Fluid Cursor */}
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true">
        <span className="cursor-label" />
      </div>

      {/* Compact Centered Floating Pill Navbar */}
      <nav className="pill-nav-wrap" aria-label="Main">
        <div className={`pill-nav ${onPine ? 'on-pine' : ''}`}>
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
              <span>Products I&apos;ve worked on</span>
              <span className="pill-drop-meta">01</span>
            </a>
            <a
              href="#experiments"
              className="pill-drop-link"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#experiments');
              }}
            >
              <span>For Fun &amp; ML</span>
              <span className="pill-drop-meta">02</span>
            </a>
            <a
              href="#highlights"
              className="pill-drop-link"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#highlights');
              }}
            >
              <span>Highlights</span>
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
              <span>Links</span>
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

      {/* Sunlit Winter Christmas Hero + 3D Crystal Snowflakes, Ruby Bauble & Falling Snow */}
      <header id="top" className="hero">
        <div className="hero-sunbeams" aria-hidden="true" />
        <WinterHero3D />

        <div className="hero-main">
          <h1 className="hero-statement">
            Arifin Huda Ifty is an AI product manager and engineer turning LLMs into{' '}
            <span className="text-winter-grad">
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
              <span>See the products</span>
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
      </header>

      {/* Deep Christmas Evergreen Showcase: Products I've Worked On + Snoopy perched on the roofline */}
      <section id="work" className="projects-band" aria-labelledby="projects-h">
        <div className="snoopy-rooftop-anchor">
          <FestiveSnoopy />
        </div>

        <div className="projects-container">
          <div className="projects-head" data-reveal>
            <div>
              <p className="projects-kicker">Co-founded · Current · Past</p>
              <h2 id="projects-h" className="projects-title">
                Products I&apos;ve worked on
              </h2>
            </div>
            <span className="projects-count">01 — 03 · CLICK ANY PRODUCT TO INSPECT</span>
          </div>

          <div className="products-grid">
            {/* Flagship Feature Card: Teachn.io */}
            <button
              type="button"
              className="product-card product-card-featured"
              data-cursor="OPEN"
              onClick={() => setActiveItem(flagshipProduct)}
            >
              <div className="product-card-main">
                <div className="product-card-top">
                  <span className="product-badge product-badge-founder">
                    {flagshipProduct.badge}
                  </span>
                  <span className="product-year">{flagshipProduct.year}</span>
                </div>

                <div className="product-title-block">
                  <h3 className="product-name">{flagshipProduct.name}</h3>
                  <p className="product-tagline">{flagshipProduct.tagline}</p>
                </div>

                <p className="product-desc">{flagshipProduct.shortDesc}</p>

                <div className="product-card-foot">
                  <div className="product-tags">
                    {flagshipProduct.stack.slice(0, 5).map((tag) => (
                      <span key={tag} className="product-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="product-cta">
                    Inspect case study <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>

              <div className="product-metrics-column">
                {flagshipProduct.metrics.map((m) => (
                  <div key={m.label} className="product-metric-box">
                    <span className="product-metric-val">{m.value}</span>
                    <span className="product-metric-lbl">{m.label}</span>
                  </div>
                ))}
              </div>
            </button>

            {/* Secondary Two-Column Row: Hire-a-Mind (Inument) & Naiyani (Former) */}
            <div className="products-subgrid">
              {otherProducts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="product-card"
                  data-cursor="OPEN"
                  onClick={() => setActiveItem(item)}
                >
                  <div className="product-card-top">
                    <span
                      className={`product-badge ${
                        item.id === 'hire-a-mind' ? 'product-badge-current' : 'product-badge-past'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span className="product-year">{item.year}</span>
                  </div>

                  <div className="product-title-block">
                    <h3 className="product-name">{item.name}</h3>
                    <p className="product-tagline">{item.tagline}</p>
                  </div>

                  <p className="product-desc">{item.shortDesc}</p>

                  <div className="product-metrics-row">
                    {item.metrics.map((m) => (
                      <div key={m.label} className="product-metric-inline">
                        <span className="product-metric-val">{m.value}</span>
                        <span className="product-metric-lbl">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="product-card-foot">
                    <div className="product-tags">
                      {item.stack.slice(0, 3).map((tag) => (
                        <span key={tag} className="product-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="product-cta">
                      Inspect <ArrowUpRight size={15} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Frosted Snow Shelves: Built for Fun + A Little ML Experience */}
      <section id="experiments" className="shelves-section" aria-label="Side projects and ML experiments">
        {/* Shelf 1: Built for Fun */}
        <div className="shelf-block">
          <div className="shelf-head" data-reveal>
            <div>
              <p className="shelf-kicker">Side Projects</p>
              <h2 className="shelf-title">Projects I did for fun</h2>
            </div>
            <p className="shelf-sub">
              Personal full-stack ideas built outside work to experiment and ship in the open.
            </p>
          </div>

          <div className="shelf-grid">
            {FUN_PROJECTS.map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                className="shelf-card"
                data-cursor="OPEN"
                onClick={() => setActiveItem(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
              >
                <div className="shelf-card-top">
                  <span className="shelf-pill">{item.badge}</span>
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shelf-gh-link"
                      aria-label={`${item.name} on GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>

                <h3 className="shelf-card-name">{item.name}</h3>
                <p className="shelf-card-tagline">{item.tagline}</p>
                <p className="shelf-card-desc">{item.shortDesc}</p>

                <div className="shelf-card-foot">
                  <div className="shelf-tags">
                    {item.stack.slice(0, 4).map((tag) => (
                      <span key={tag} className="shelf-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="shelf-inspect">
                    Details <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shelf 2: A Little ML Experience */}
        <div className="shelf-block shelf-block-ml">
          <div className="shelf-head" data-reveal>
            <div>
              <p className="shelf-kicker">ML Research &amp; Modeling</p>
              <h2 className="shelf-title">A little ML experience</h2>
            </div>
            <p className="shelf-sub">
              Separate from my product work—hands-on neural network and tabular modeling experiments.
            </p>
          </div>

          <div className="shelf-grid">
            {ML_EXPERIMENTS.map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                className="shelf-card shelf-card-ml"
                data-cursor="OPEN"
                onClick={() => setActiveItem(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
              >
                <div className="shelf-card-top">
                  <span className="shelf-pill shelf-pill-ml">{item.badge}</span>
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shelf-gh-link"
                      aria-label={`${item.name} on GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>

                <h3 className="shelf-card-name">{item.name}</h3>
                <p className="shelf-card-tagline">{item.tagline}</p>
                <p className="shelf-card-desc">{item.shortDesc}</p>

                <div className="ml-spec-strip">
                  {item.metrics.map((m) => (
                    <div key={m.label} className="ml-spec-cell">
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className="shelf-card-foot">
                  <div className="shelf-tags">
                    {item.stack.slice(0, 4).map((tag) => (
                      <span key={tag} className="shelf-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="shelf-inspect">
                    Details <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Proof Carousel */}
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

      {/* Minimal Footer Strip */}
      <footer className="site-footbar">
        <span>Arifin Huda Ifty</span>
        <span>AI Product Management &amp; Engineering</span>
        <span>© 2026 ifty.me</span>
      </footer>

      {/* Inspection Drawer */}
      <ProjectDrawer item={activeItem} onClose={() => setActiveItem(null)} />
    </>
  );
};

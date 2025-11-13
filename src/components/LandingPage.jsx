import React, { useState } from 'react'

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-root">
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <a className="brand" href="#" aria-label="ACME Internal Home">
            <svg className="brand-logo" viewBox="0 0 24 24" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="4" />
            </svg>
            <span className="brand-name">ACME Internal</span>
          </a>

          <nav className={`primary-nav ${menuOpen ? 'open' : ''}`} aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a className="cta" href="#contact">Get Started</a>
          </nav>

          <button
            className="mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((s) => !s)}
          >
            <span className="sr-only">Toggle menu</span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-text">
            <span className="badge">New · Internal Release</span>
            <h1>Build faster. Ship smarter. <span className="accent">Internal Landing</span></h1>
            <p className="lead">A pixel-focused, responsive landing template for internal launches — accessible and fast.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#contact">Request Access</a>
              <a className="btn ghost" href="#features">See Features</a>
            </div>

            <ul className="stats">
              <li><strong>1.2k+</strong><span>Users</span></li>
              <li><strong>99.99%</strong><span>Uptime</span></li>
              <li><strong>12</strong><span>Integrations</span></li>
              <li><strong>24/7</strong><span>Support</span></li>
            </ul>
          </div>

          <figure className="hero-media" aria-hidden>
            <img
              src="https://images.unsplash.com/photo-1526378728571-07a2b1a1b3fb?q=80&w=1200&auto=format&fit=crop"
              alt=""
              loading="lazy"
              width="1200"
              height="800"
            />
            <figcaption className="sr-only">Team working on product</figcaption>
          </figure>
        </section>

        <section id="features" className="container features">
          <h2>Features</h2>
          <p className="section-lead">Designed for internal product teams — lightweight, accessible, and fast.</p>

          <ul className="feature-grid">
            {[
              { title: 'Pixel-Perfect', desc: 'Match Figma spacing, typography, and layout.' },
              { title: 'Responsive', desc: 'Mobile, tablet, and desktop breakpoints.' },
              { title: 'Accessible', desc: 'Semantic markup + keyboard interactions.' },
              { title: 'Fast', desc: 'Lazy images, minimal JS.' },
              { title: 'Cross-Browser', desc: 'Chromium, Firefox, Safari, Edge.' },
              { title: 'Extendable', desc: 'Component-based and easy to modify.' },
            ].map((f) => (
              <li key={f.title} className="feature">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="container about">
          <h3>Accessibility & Performance</h3>
          <ul>
            <li>Semantic HTML: header, nav, main, section, footer</li>
            <li>Focus-visible styles and keyboard-first interactions</li>
            <li>Images use <code>loading="lazy"</code> and should use <code>srcset</code> in production</li>
            <li>Run Lighthouse and axe-core for validation</li>
          </ul>
        </section>

        <section id="contact" className="cta-panel">
          <div className="container cta-inner">
            <div>
              <h4>Ready to roll out?</h4>
              <p>Request internal access or download assets for your team.</p>
            </div>

            <form
              className="request-form"
              onSubmit={(e) => {
                e.preventDefault()
                // stub: wire to your API
                alert('Request submitted (stub). Integrate with your internal API.')
              }}
            >
              <label htmlFor="email" className="sr-only">Work email</label>
              <input id="email" type="email" required placeholder="your@company.com" />
              <button type="submit" className="btn form-btn">Request</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} ACME Internal — For internal use only.</p>
          <nav className="footer-links" aria-label="Footer">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

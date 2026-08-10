import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="aboutpage-wrapper">
      {/* Navbar placeholder */}
      <div className="aboutpage-nav-placeholder"></div>

      {/* ========== HERO SECTION - CENTERED ========== */}
      <section className="aboutpage-hero">
        <div className="aboutpage-container">
          <div className="aboutpage-hero-content">
            <div className="aboutpage-hero-badge">
              <span className="aboutpage-badge-dot"></span>
              PHIXX LABS · SINCE 2024
            </div>
            <h1 className="aboutpage-hero-title">
              <span className="aboutpage-gradient-text">Purpose</span> driven systems<br />
              that actually scale
            </h1>
            <p className="aboutpage-hero-description">
              We don't build noise. We build systems that solve real problems, scale cleanly,<br />
              and actually make sense. Every product starts with a simple question:
            </p>
            <div className="aboutpage-hero-quote">
              <span className="aboutpage-quote-mark">"</span>
              Does this create real value, or just look impressive?
              <span className="aboutpage-quote-mark">"</span>
            </div>
            <div className="aboutpage-hero-verdict">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              If it fails the test, it doesn't get built.
            </div>
          </div>
        </div>
      </section>

      {/* ========== PHILOSOPHY GRID ========== */}
      <section className="aboutpage-philosophy">
        <div className="aboutpage-container">
          <div className="aboutpage-section-header">
            <div className="aboutpage-section-tag">PHILOSOPHY</div>
            <h2 className="aboutpage-section-title">
              Built on five principles<br />
              that define everything we do
            </h2>
          </div>

          <div className="aboutpage-philosophy-grid">
            {/* P - Purpose */}
            <div className="aboutpage-philosophy-card">
              <div className="aboutpage-card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15 8H22L16 12L19 18L12 14L5 18L8 12L2 8H9L12 2Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="aboutpage-card-letter">P</div>
              <h3 className="aboutpage-card-title">Purpose</h3>
              <p className="aboutpage-card-text">
                Phixx Labs exists because most tech is bloated, disconnected, built without clarity. 
                We don't build noise. We build systems that solve real problems, scale cleanly, 
                and actually make sense.
              </p>
              <div className="aboutpage-card-divider"></div>
              <p className="aboutpage-card-quote">
                “Does this create real value?” If it fails, it's not built.
              </p>
            </div>

            {/* H - Hypothesis */}
            <div className="aboutpage-philosophy-card">
              <div className="aboutpage-card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12H15M12 9V15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="aboutpage-card-letter">H</div>
              <h3 className="aboutpage-card-title">Hypothesis</h3>
              <p className="aboutpage-card-text">
                Technology should behave like a system, not a collection of features. Rooted in 
                experimentation, iteration, and ruthless validation. Ideas are hypotheses. 
                They survive pressure or are discarded.
              </p>
              <div className="aboutpage-card-divider"></div>
              <p className="aboutpage-card-quote">No attachment. Just outcomes.</p>
            </div>

            {/* I - Innovation */}
            <div className="aboutpage-philosophy-card">
              <div className="aboutpage-card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.663 17H4.337C3.592 17 3 16.41 3 15.667V4.333C3 3.59 3.592 3 4.337 3H19.663C20.408 3 21 3.59 21 4.333V15.667C21 16.41 20.408 17 19.663 17H14.337M12 21V12M9 15L12 12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="aboutpage-card-letter">I</div>
              <h3 className="aboutpage-card-title">Innovation</h3>
              <p className="aboutpage-card-text">
                Innovation is not about trends. It's about building things that are scalable from day one, 
                designed with intent, engineered for real-world usage.
              </p>
              <div className="aboutpage-card-divider"></div>
              <p className="aboutpage-card-quote">Tools that integrate into behavior—not disrupt it blindly.</p>
            </div>

            {/* X - Execution */}
            <div className="aboutpage-philosophy-card">
              <div className="aboutpage-card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 3L19 21M5 21L19 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M12 8L16 12L12 16L8 12L12 8Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="aboutpage-card-letter">X</div>
              <h3 className="aboutpage-card-title">Execution</h3>
              <p className="aboutpage-card-text">
                Execution is where most ideas die. We prioritize clean architecture over shortcuts, 
                functionality over hype, systems over one-off solutions.
              </p>
              <div className="aboutpage-card-divider"></div>
              <p className="aboutpage-card-quote">If it can't be maintained, scaled, understood—it's broken.</p>
            </div>

            {/* X - Expansion */}
            <div className="aboutpage-philosophy-card">
              <div className="aboutpage-card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 3H5C3.89543 3 3 3.89543 3 5V8M21 8V5C21 3.89543 20.1046 3 19 3H16M16 21H19C20.1046 21 21 20.1046 21 19V16M3 16V19C3 20.1046 3.89543 21 5 21H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M12 8L16 12L12 16L8 12L12 8Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="aboutpage-card-letter">X</div>
              <h3 className="aboutpage-card-title">Expansion</h3>
              <p className="aboutpage-card-text">
                Phixx Labs is not a single product company. It's a foundation for multiple systems, 
                products, and ecosystems that connect and evolve.
              </p>
              <div className="aboutpage-card-divider"></div>
              <p className="aboutpage-card-quote">We don't think in launches. We think in lifecycles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== QUOTE 1 ========== */}
      <div className="aboutpage-container">
        <div className="aboutpage-quote-block">
          <div className="aboutpage-quote-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 11H6C4.89543 11 4 11.8954 4 13V17C4 18.1046 4.89543 19 6 19H10C11.1046 19 12 18.1046 12 17V13C12 11.8954 11.1046 11 10 11ZM10 11V8C10 5.79086 11.7909 4 14 4H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M18 11H14C12.8954 11 12 11.8954 12 13V17C12 18.1046 12.8954 19 14 19H18C19.1046 19 20 18.1046 20 17V13C20 11.8954 19.1046 11 18 11Z" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </div>
          <p className="aboutpage-quote-text">
            Design isn't decoration. It's how complex ideas become usable. If people don't understand 
            what you built, you didn't design it—you just made it look good.
          </p>
          <div className="aboutpage-quote-author">
            <div className="aboutpage-author-line"></div>
            <span>Muhammad Ahmad — Founder</span>
          </div>
        </div>
      </div>

      {/* ========== CORE TEAM SECTION ========== */}
      <section className="aboutpage-team">
        <div className="aboutpage-container">
          <div className="aboutpage-section-header aboutpage-section-header-centered">
            <div className="aboutpage-section-tag">CORE TEAM</div>
            <h2 className="aboutpage-section-title">
              Two founders, one philosophy:<br />
              systems that endure.
            </h2>
          </div>

          <div className="aboutpage-team-grid">
            {/* Muhammad Ahmad */}
            <div className="aboutpage-team-card">
              <div className="aboutpage-team-avatar">
                <div className="aboutpage-avatar-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M5 20V19C5 15.134 8.13401 12 12 12C15.866 12 19 15.134 19 19V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </div>
              </div>
              <h3 className="aboutpage-team-name">Muhammad Ahmad</h3>
              <div className="aboutpage-team-role">Founder · Graphic Designer · Composition Editor</div>
              <p className="aboutpage-team-bio">
                The visual and conceptual backbone of Phixx Labs. Translates complex systems into clear, 
                structured, and impactful design. Works at the intersection of visual identity, product 
                storytelling, and system composition.
              </p>
              <div className="aboutpage-team-focus">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                <strong>Focus:</strong> making sure what we build is not just functional — but understandable and precise.
              </div>
            </div>

            {/* Muhammad Zain */}
            <div className="aboutpage-team-card">
              <div className="aboutpage-team-avatar">
                <div className="aboutpage-avatar-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 9L12 5L16 9M8 15L12 19L16 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 5V12M12 19V12M12 12H19M12 12H5" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </div>
              </div>
              <h3 className="aboutpage-team-name">Muhammad Zain</h3>
              <div className="aboutpage-team-role">Co-Founder · Developer</div>
              <p className="aboutpage-team-bio">
                The system architect behind the execution. Builds and maintains the technical infrastructure 
                that powers Phixx Labs products. Specializes in scalable system design, backend architecture, 
                and real-world implementation of complex ideas.
              </p>
              <div className="aboutpage-team-focus">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 6V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                <strong>Focus:</strong> turning abstract concepts into working, reliable systems.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== QUOTE 2 + EXPANSION ========== */}
      <section className="aboutpage-closing-section">
        <div className="aboutpage-container">
          <div className="aboutpage-quote-block aboutpage-quote-block-dark">
            <div className="aboutpage-quote-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 11H6C4.89543 11 4 11.8954 4 13V17C4 18.1046 4.89543 19 6 19H10C11.1046 19 12 18.1046 12 17V13C12 11.8954 11.1046 11 10 11ZM10 11V8C10 5.79086 11.7909 4 14 4H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M18 11H14C12.8954 11 12 11.8954 12 13V17C12 18.1046 12.8954 19 14 19H18C19.1046 19 20 18.1046 20 17V13C20 11.8954 19.1046 11 18 11Z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
            <p className="aboutpage-quote-text">
              An idea means nothing until it survives execution. If it can't scale, can't handle load, 
              or breaks under pressure—it was never a good idea to begin with.
            </p>
            <div className="aboutpage-quote-author">
              <div className="aboutpage-author-line"></div>
              <span>Muhammad Zain — Co-Founder</span>
            </div>
          </div>

          <div className="aboutpage-expansion-box">
            <div className="aboutpage-expansion-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2V4M12 20V22M4 12H2M6 12H4M20 12H22M18 12H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8Z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
            <p className="aboutpage-expansion-text">
              Phixx Labs is a foundation for multiple systems, products, and ecosystems that connect and evolve over time.
              <strong> We don't think in launches — we think in lifecycles.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ========== FOOTER PLACEHOLDER ========== */}
      <div className="aboutpage-footer-placeholder"></div>

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "PHIXX LABS",
          "url": "https://phixxlabs.com/about",
          "logo": "https://phixxlabs.com/images/logo.jpg",
          "description": "Purpose-driven systems, scalable architecture. Founded by Muhammad Ahmad and Muhammad Zain.",
          "founder": [
            {
              "@type": "Person",
              "name": "Muhammad Ahmad",
              "jobTitle": "Founder, Graphic Designer, Composition Editor",
              "description": "Visual identity, system composition, product storytelling"
            },
            {
              "@type": "Person",
              "name": "Muhammad Zain",
              "jobTitle": "Co-Founder, Developer",
              "description": "Scalable system design, backend architecture, implementation"
            }
          ],
          "knowsAbout": ["purpose driven tech", "clean architecture", "scalable systems", "digital loyalty", "automation"]
        })}
      </script>
    </div>
  );
};

export default AboutPage;
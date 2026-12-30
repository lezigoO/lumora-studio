
import { useState } from 'react'
import { ArrowUpRight, Menu, X, Sparkles } from 'lucide-react'
import './App.css'

// Replace this with your real business email
const CONTACT_EMAIL = 'hello.lezigo@gmail.com'

const services = [
  {
    number: '01',
    title: 'Brand Identity',
    desc: 'Distinctive visual identities that make your business unforgettable.',
  },
  {
    number: '02',
    title: 'Web Design',
    desc: 'Beautiful, thoughtful interfaces designed around your customers.',
  },
  {
    number: '03',
    title: 'Development',
    desc: 'Fast, responsive and scalable websites built for growth.',
  },
  {
    number: '04',
    title: 'Digital Strategy',
    desc: 'Clear digital direction that turns ideas into meaningful results.',
  },
]

const projects = [
  {
    name: 'Maison Studio',
    type: 'Luxury Interior & Architecture',
    color: 'project-one',
    number: '01',
    tagline: 'Spaces that tell stories.',
    detail: 'INTERIOR DESIGN Â· ARCHITECTURE',
  },
  {
    name: 'Forma Objects',
    type: 'Premium E-commerce Experience',
    color: 'project-two',
    number: '02',
    tagline: 'Objects for better living.',
    detail: 'CURATED DESIGN Â· SHOP COLLECTION',
  },
  {
    name: 'Sunday Collective',
    type: 'Creative Agency Website',
    color: 'project-three',
    number: '03',
    tagline: 'A little more creative.',
    detail: 'CREATIVE STUDIO Â· BRAND STRATEGY',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      {/* Navigation */}
      <nav className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          lumora<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Our Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="mobile-contact" onClick={closeMenu}>
            Let's Talk â†—
          </a>
        </div>

        <a className="nav-cta" href="#contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Hero */}
      <section className="hero-section" id="home">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={14} />
            INDEPENDENT CREATIVE DIGITAL STUDIO
          </div>

          <h1>
            Ideas into<br />
            <span>experiences.</span>
          </h1>

          <p>
            We create thoughtful digital experiences and distinctive brands
            that help ambitious businesses move forward.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-btn">
              Explore our work <ArrowUpRight size={17} />
            </a>

            <a href="#services" className="text-btn">
              What we do <span>â†—</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="floating-card card-top">
            <span className="status-dot" />
            Creative Direction
          </div>

          <div className="browser-mockup">
            <div className="browser-bar">
              <div className="browser-dots">
                <i />
                <i />
                <i />
              </div>
              <span>lumora.studio</span>
            </div>

            <div className="mockup-content">
              <div className="mockup-nav">
                <strong>atelier.</strong>
                <span>MENU +</span>
              </div>

              <div className="mockup-heading">
                <span>DESIGN THAT INSPIRES</span>
                <h3>
                  Beyond<br />
                  ordinary<span>.</span>
                </h3>
                <div className="mockup-line" />
              </div>

              <div className="mockup-bottom">
                <span>CREATIVE STUDIO Â· 2026</span>
                <span>EXPLORE â†—</span>
              </div>
            </div>
          </div>

          <div className="floating-card card-bottom">
            <span className="sparkle-mark">âœ³</span>
            <div>
              <strong>Thoughtful Design</strong>
              <small>Made with purpose</small>
            </div>
          </div>

          <div className="visual-badge">âœ¦</div>
        </div>

        <div className="hero-bottom">
          <span>DESIGN WITH PURPOSE. BUILT FOR IMPACT.</span>
          <span>SCROLL TO EXPLORE â†“</span>
        </div>
      </section>

      {/* About */}
      <section className="intro-section" id="about">
        <span className="section-label">01 / WHO WE ARE</span>

        <div>
          <h2>
            Good design is not just how it looks. It's how it
            <span> makes you feel.</span>
          </h2>

          <p>
            We are a creative digital studio bringing strategy, design and
            technology together to build meaningful online experiences.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <div>
            <span className="section-label">02 / WHAT WE DO</span>
            <h2>
              Made to move<br />
              your business <span>forward.</span>
            </h2>
          </div>

          <p>
            From the first idea to the final pixel, we bring every detail
            together with purpose.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span>{service.number}</span>

              <div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>

              <ArrowUpRight className="service-arrow" />
            </article>
          ))}
        </div>
      </section>

      {/* Selected Work */}
      <section className="work-section" id="work">
        <div className="section-heading">
          <div>
            <span className="section-label">03 / SELECTED WORK</span>
            <h2>
              Ideas made <span>visible.</span>
            </h2>
          </div>

          <p>
            A selection of creative concept projects exploring identity,
            interaction and digital experiences.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-art ${project.color}`}>
                <span className="project-index">
                  {project.number} / CONCEPT
                </span>

                {project.number === '01' && (
                  <div className="project-preview maison-preview">
                    <div className="preview-nav">
                      <strong>MAISON.</strong>
                      <span>STUDIO &nbsp;&nbsp; ABOUT &nbsp;&nbsp; CONTACT</span>
                    </div>

                    <div className="maison-content">
                      <span>INTERIORS WITH INTENTION</span>
                      <h3>
                        Spaces that<br />
                        tell stories.
                      </h3>
                      <span className="preview-button">
                        DISCOVER OUR WORK â†—
                      </span>
                    </div>

                    <div className="maison-decoration">
                      <div />
                      <div />
                    </div>

                    <span className="preview-caption">
                      ARCHITECTURE Â· INTERIOR DESIGN
                    </span>
                  </div>
                )}

                {project.number === '02' && (
                  <div className="project-preview forma-preview">
                    <div className="preview-nav">
                      <strong>forma.</strong>
                      <span>OBJECTS &nbsp;&nbsp; COLLECTION &nbsp;&nbsp; BAG (0)</span>
                    </div>

                    <div className="forma-content">
                      <span>DESIGNED FOR EVERYDAY LIVING</span>
                      <h3>
                        Objects for<br />
                        better living.
                      </h3>

                      <div className="forma-product">
                        <div className="product-vase" />
                        <div className="product-vase vase-small" />
                      </div>

                      <span className="forma-caption">
                        THE NEW OBJECT COLLECTION â€” 2026
                      </span>
                    </div>
                  </div>
                )}

                {project.number === '03' && (
                  <div className="project-preview sunday-preview">
                    <div className="preview-nav">
                      <strong>sundayÂ®</strong>
                      <span>WORK &nbsp;&nbsp; STUDIO &nbsp;&nbsp; SAY HELLO â†—</span>
                    </div>

                    <div className="sunday-content">
                      <span>INDEPENDENT CREATIVE STUDIO</span>
                      <h3>
                        A little more<br />
                        <em>creative.</em>
                      </h3>
                      <div className="sunday-shape">S.</div>
                    </div>

                    <span className="sunday-caption">
                      GOOD IDEAS. GOOD PEOPLE. GOOD WORK.
                    </span>
                  </div>
                )}

                <span className="project-open">
                  <ArrowUpRight />
                </span>
              </div>

              <div className="project-meta">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                </div>

                <span>CONCEPT DEMO</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Statement */}
      <section className="statement-section">
        <span className="section-label">A DIFFERENT WAY OF THINKING</span>

        <h2>
          Make it simple.<br />
          <span>Make it meaningful.</span>
        </h2>

        <p>
          Great digital experiences start with a clear idea and thoughtful
          execution.
        </p>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <span className="section-label">04 / HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's create<br />
          something <span>great.</span>
        </h2>

        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            CONTACT_EMAIL
          )}&su=${encodeURIComponent('Project Enquiry - Lumora Studio')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-btn"
        >
          Start a conversation <ArrowUpRight size={17} />
        </a>
      </section>

      {/* Footer */}
      <footer>
        <a className="brand" href="#home">
          lumora<span>.</span>
        </a>

        <span>INDEPENDENT CREATIVE DIGITAL STUDIO</span>

        <span>Â© 2026 LUMORA STUDIO Â· CONCEPT DEMO</span>
      </footer>
    </main>
  )
}

export default App


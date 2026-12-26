import logo from "./assets/klyvora-logo.png";
import './App.css'

function App() {
  return (
    <div className="website">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="brand">
  <img src={logo} alt="KLYVORA" className="klyvora-logo" />
</a>

        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#solutions">Solutions</a>
          <a href="#work">Our Work</a>
          <a href="#about">About</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              INDEPENDENT DIGITAL TECHNOLOGY STUDIO
            </div>

            <h1>
              We build what
              <br />
              <span>moves business</span>
              <br />
              forward<span className="accent">.</span>
            </h1>

            <p className="hero-description">
              We transform ambitious ideas into powerful digital experiences,
              intelligent software and products built for what's next.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="primary-button">
                Start a project <span>↗</span>
              </a>
              <a href="#services" className="secondary-button">
                Explore what we do <span>↓</span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="visual-core">
              <div className="core-symbol">K</div>
              <div className="core-caption">IDEAS INTO INNOVATION</div>
            </div>

            <div className="floating-card card-top">
              <span>✳</span> Creative thinking
            </div>

            <div className="floating-card card-bottom">
              <span>◈</span> Intelligent technology
            </div>
          </div>

          <div className="hero-footer">
            <span>DESIGNED FOR POSSIBILITY</span>
            <span>01 — 04</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="intro-section" id="about">
          <p className="section-label">01 / WHO WE ARE</p>

          <h2>
            Technology should do more
            than work. It should make
            <span> things possible.</span>
          </h2>

          <p className="intro-description">
            Klyvora is a digital technology brand focused on building
            thoughtful websites, custom software and digital products
            that solve real-world problems.
          </p>
        </section>

        {/* SERVICES SECTION */}
        <section className="services-section" id="services">
          <div className="section-heading">
            <p className="section-label">02 / WHAT WE DO</p>
            <h2>Ideas deserve <span>great execution.</span></h2>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <span className="service-number">01</span>
              <div className="service-icon">✳</div>
              <h3>Web Experiences</h3>
              <p>
                Modern, responsive websites that communicate your brand
                and turn visitors into customers.
              </p>
              <a href="#contact">Explore service ↗</a>
            </article>

            <article className="service-card">
              <span className="service-number">02</span>
              <div className="service-icon">⌘</div>
              <h3>Custom Software</h3>
              <p>
                Business applications, dashboards and management systems
                designed around your needs.
              </p>
              <a href="#contact">Explore service ↗</a>
            </article>

            <article className="service-card">
              <span className="service-number">03</span>
              <div className="service-icon">◈</div>
              <h3>AI Solutions</h3>
              <p>
                Practical AI-powered tools and intelligent workflows
                that help simplify complex tasks.
              </p>
              <a href="#contact">Explore service ↗</a>
            </article>

            <article className="service-card">
              <span className="service-number">04</span>
              <div className="service-icon">◇</div>
              <h3>Digital Products</h3>
              <p>
                Useful online products and SaaS platforms designed
                to solve everyday business challenges.
              </p>
              <a href="#contact">Explore service ↗</a>
            </article>
          </div>
        </section>

        {/* APPROACH SECTION */}
        <section className="solutions-section" id="solutions">
          <p className="section-label">03 / OUR APPROACH</p>

          <h2>
            From the first idea
            <br />
            to the <span>finished product.</span>
          </h2>

          <p>
            We believe great digital solutions start with understanding
            the problem, thinking clearly and building with purpose.
          </p>

          <div className="approach-list">
            <div><span>01</span> Understand the challenge <b>↗</b></div>
            <div><span>02</span> Design the right solution <b>↗</b></div>
            <div><span>03</span> Build with intention <b>↗</b></div>
            <div><span>04</span> Improve and grow <b>↗</b></div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="work-section" id="work">
          <p className="section-label">04 / OUR WORK</p>

          <h2>
            Built with purpose.
            <br />
            <span>Made to be useful.</span>
          </h2>

          <p>
            We create digital solutions with a focus on usability,
            thoughtful engineering and practical results.
          </p>

          <div className="project-grid">
            <article className="project-card">
              <span className="project-type">PERSONAL PROJECT · 01</span>

              <h3>Incident Intelligence Platform</h3>

              <p>
                A web-based incident management platform featuring incident
                tracking, status workflows and analytics.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>FastAPI</span>
                <span>PostgreSQL</span>
              </div>

              <a
                href="https://incident-intelligence-platform-1.onrender.com"
                target="_blank"
                rel="noreferrer"
              >
                View live project ↗
              </a>
            </article>

            <article className="project-card">
              <span className="project-type">PERSONAL PROJECT · 02</span>

              <h3>Issue Reporter</h3>

              <p>
                A location-aware issue reporting application with priority,
                status tracking and an interactive map.
              </p>

              <div className="project-tech">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>Leaflet</span>
              </div>

              <a
                href="https://pavanidev772.github.io/issue-reporter/"
                target="_blank"
                rel="noreferrer"
              >
                View live project ↗
              </a>
            </article>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <p className="section-label">LET'S BUILD SOMETHING</p>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it real.</span>
          </h2>

          <p>
            Tell us what you're planning. Let's explore how technology
            can help bring it to life.
          </p>

          <form
            className="contact-form"
            action="https://formsubmit.co/hello.klyvora@gmail.com"
            method="POST"
          >
            <input
              type="hidden"
              name="_subject"
              value="New KLYVORA website enquiry"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your email address"
                required
              />
            </div>

            <input
              type="text"
              name="company"
              placeholder="Company name (optional)"
            />

            <select name="service" defaultValue="" required>
              <option value="" disabled>
                What service are you looking for?
              </option>
              <option>Website Development</option>
              <option>Custom Software</option>
              <option>AI Solutions</option>
              <option>Digital Products</option>
              <option>Something Else</option>
            </select>

            <textarea
              name="message"
              placeholder="Tell us a little about your project..."
              rows="5"
              required
            />

            <button
              type="submit"
              className="primary-button"
            >
              Send enquiry <span>↗</span>
            </button>

            <p className="form-note">
              Your enquiry will be sent to hello.klyvora@gmail.com.
            </p>
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#" className="brand">KLYVORA<span>.</span></a>
        <p>Build Beyond Boundaries.</p>
        <span>
          © {new Date().getFullYear()} Klyvora. All rights reserved.
        </span>
      </footer>
    </div>
  )
}

export default App


import { useState } from 'react'
import './App.css'
import Leadership from './components/Leadership'
import Achievements from './components/Achievements'

function App() {
  const [copyStatus, setCopyStatus] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        'paramih36@gmail.com'
      )
      setCopyStatus('Email copied!')
    } catch {
      setCopyStatus('Please copy the address manually.')
    }
  }

  return (
    <div className="portfolio">

      {/* Navigation Bar */}
      <nav className="navbar">

        <a href="#home" className="logo">
          <span className="logo-symbol">{">_"}</span>

          <span className="logo-name">
            parami<span>.dev</span>
          </span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#leadership">Leadership</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>

      {/* Hero Section */}
      <main id="home" className="hero">

        <div className="hero-content">

          <p className="greeting">HELLO, I'M</p>

          <h1>
            Parami <span>Gunasekara.</span>
          </h1>

          <h2>
            IIT Undergraduate
            <br />
            DevOps & Cloud Enthusiast
          </h2>

          <p className="hero-description">
            Passionate about cloud technologies, automation,
            and building reliable systems. Currently learning
            and exploring the world of DevOps.
          </p>

          <div className="hero-buttons">

            <a
              href="#skills"
              className="primary-button"
            >
              Explore My Skills
            </a>

            <a
              href="https://github.com/ParamiGunasekara"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              GitHub Profile
            </a>

          </div>
        </div>

        <div className="hero-image-container">
          <img
            src="/images/profile.jpeg"
            alt="Parami Gunasekara"
            className="hero-image"
          />
        </div>

      </main>

      {/* About Me Section */}
      <section id="about" className="about-section">

        <p className="section-label">
          GET TO KNOW ME
        </p>

        <h2 className="section-title">
          About <span>Me.</span>
        </h2>

        <div className="about-content">

          <div className="about-text">

            <p>
              I'm an Industrial Information Technology
              undergraduate at Uva Wellassa University of
              Sri Lanka, with an interest in DevOps and
              cloud technologies.
            </p>

            <p>
              I'm currently learning about automation,
              containerization, CI/CD, and cloud
              infrastructure while developing my
              technical and problem-solving skills.
            </p>

          </div>

          {/* Education Card */}
          <div className="education-info">

            <div className="education-header">

              <div className="education-icon">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 10L12 5L2 10L12 15L22 10Z" />
                  <path d="M6 12V17C9 20 15 20 18 17V12" />
                  <path d="M22 10V16" />
                </svg>
              </div>

              <h3>Education</h3>

            </div>

            <h4 className="education-degree">
              BSc (Hons) in Industrial Information Technology
            </h4>

            <p className="education-university">
              Uva Wellassa University of Sri Lanka
            </p>

            <div className="education-divider"></div>

            <div className="education-graduation">
              <span>Expected Graduation</span>
              <strong>2027</strong>
            </div>

          </div>

        </div>

      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">

        <p className="section-label">
          WHAT I'M LEARNING
        </p>

        <h2 className="section-title">
          Technical <span>Skills.</span>
        </h2>

        <div className="skills-grid">

          {[
            'Linux',
            'Docker',
            'Kubernetes',
            'Git & GitHub',
            'CI/CD',
            'Networking',
            'React',
            'Java',
            'HTML & CSS',
            'PHP',
            'SQL & Databases',
          ].map((skill) => (

            <div className="skill-card" key={skill}>
              <span className="skill-dot"></span>
              {skill}
            </div>

          ))}

        </div>

      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
        className="certifications-section"
      >

        <p className="section-label">
          MY LEARNING JOURNEY
        </p>

        <h2 className="section-title">
          My <span>Certifications.</span>
        </h2>

        <div className="certifications-grid">

          {/* Microservices Certificate */}
          <div className="certificate-card">

            <p className="certificate-category">
              DEVOPS
            </p>

            <h3>
              DevOps Foundations: Microservices
            </h3>

            <p className="certificate-provider">
              LinkedIn Learning
            </p>

            <p className="certificate-date">
              July 2026
            </p>

            <a
              href="/certificates/devops-microservices.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-button"
            >
              View Certificate ↗
            </a>

          </div>

          {/* Kubernetes Certificate */}
          <div className="certificate-card">

            <p className="certificate-category">
              KUBERNETES
            </p>

            <h3>
              Kubernetes From 10000 Feet
            </h3>

            <p className="certificate-provider">
              CoDeKu DevOps Academy
            </p>

            <a
              href="/certificates/kubernetes-fundamentals.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-button"
            >
              View Certificate ↗
            </a>

          </div>

        </div>

      </section>

      {/* Leadership & Engagement Section */}
      <Leadership />

      {/* Achievements & Competitions Section */}
      <Achievements />

      {/* Contact Section */}
      <section id="contact" className="contact-section">

        <p className="section-label">
          LET'S CONNECT
        </p>

        <h2 className="section-title">
          Get In <span>Touch.</span>
        </h2>

        <p className="contact-description">
          I'm always interested in learning opportunities,
          collaborations, and connecting with people in
          technology. Feel free to reach out!
        </p>

        <div className="contact-links">

          {/* Email */}
          <div className="contact-card email-card">

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=paramih36%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="email-main-link"
            >
              <span className="contact-icon">✉</span>
              <span>Email</span>
              <span className="email-address">
                paramih36@gmail.com
              </span>
            </a>

            <div className="email-actions">

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=paramih36%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="email-action-button"
              >
                Send Email ↗
              </a>

              <button
                type="button"
                className="email-action-button"
                onClick={copyEmail}
              >
                Copy
              </button>

            </div>

            <span
              className="copy-status"
              role="status"
            >
              {copyStatus}
            </span>

          </div>

          {/* GitHub */}
          <a
            href="https://github.com/ParamiGunasekara"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-icon">⌘</span>
            <span>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/hansikaparami"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-icon">in</span>
            <span>LinkedIn</span>
          </a>

          {/* Medium */}
          <a
            href="https://medium.com/@paramih36"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-icon">
              <svg
                width="29"
                height="29"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <ellipse
                  cx="6"
                  cy="12"
                  rx="6"
                  ry="6"
                />
                <ellipse
                  cx="16"
                  cy="12"
                  rx="3.5"
                  ry="5.8"
                />
                <ellipse
                  cx="22.4"
                  cy="12"
                  rx="1.3"
                  ry="5.3"
                />
              </svg>
            </span>
            <span>Medium</span>
          </a>

        </div>

      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Parami Gunasekara.
        </p>
      </footer>

    </div>
  )
}

export default App

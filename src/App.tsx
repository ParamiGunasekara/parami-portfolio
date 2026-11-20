
import { useState } from 'react'
import './App.css'

import Hero from './components/Hero'
import Projects from './components/Projects'
import Leadership from './components/Leadership'
import Achievements from './components/Achievements'

function App() {
  const [copyStatus, setCopyStatus] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('paramih36@gmail.com')
      setCopyStatus('Email copied!')
    } catch {
      setCopyStatus('Unable to copy email.')
    }
  }

  return (
    <div className="portfolio">

      {/* Navigation */}

      <nav className="navbar">

        <a href="#home" className="logo">
          <span className="logo-symbol">{'>_'}</span>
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

      <Hero />

      {/* About Section */}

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
              I'm an Industrial Information Technology undergraduate
              at Uva Wellassa University of Sri Lanka, with an interest
              in DevOps and cloud technologies.
            </p>

            <p>
              I'm currently learning about automation, containerization,
              CI/CD, and cloud infrastructure while developing my
              technical and problem-solving skills.
            </p>

          </div>

          <div className="education-info">

            <div className="education-header">

              <div className="education-icon">

                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                  <path d="M6 12v5c4 3 8 3 12 0v-5" />
                  <path d="M22 10v6" />
                </svg>

              </div>

              <h3>Education</h3>

            </div>

            <p className="education-degree">
              BSc (Hons) in Industrial Information Technology
            </p>

            <p className="education-university">
              Uva Wellassa University of Sri Lanka
            </p>

            <div className="education-divider" />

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

            <div key={skill} className="skill-card">
              <span className="skill-dot" />
              {skill}
            </div>

          ))}

        </div>

      </section>

      {/* Projects Workspace */}

      <Projects />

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

          <div className="certificate-card">

            <span className="certificate-category">
              DEVOPS
            </span>

            <h3>DevOps Foundations: Microservices</h3>

            <p>LinkedIn Learning</p>

            <p>July 2026</p>

            <a
              href="/certificates/devops-microservices.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Certificate ↗
            </a>

          </div>

          <div className="certificate-card">

            <span className="certificate-category">
              KUBERNETES
            </span>

            <h3>Kubernetes From 10000 Feet</h3>

            <p>CoDeKu DevOps Academy</p>

            <a
              href="/certificates/kubernetes-fundamentals.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Certificate ↗
            </a>

          </div>

        </div>

      </section>

      {/* Leadership Section */}

      <Leadership />

      {/* Achievements Section */}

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
          collaborations, and connecting with people in technology.
          Feel free to reach out!
        </p>

        <div className="contact-links">

          {/* Email */}

          <div className="contact-card email-card">

            <a
              className="email-main-link"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=paramih36%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >

              <span className="contact-icon">✉</span>

              <h3>Email</h3>

              <span className="email-address">
                paramih36@gmail.com
              </span>

            </a>

            <div className="email-actions">

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=paramih36%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Send Email ↗
              </a>

              <button
                type="button"
                onClick={copyEmail}
              >
                Copy
              </button>

            </div>

            <span className="copy-status" role="status">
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
            <h3>GitHub</h3>
            <p>View my repositories</p>
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/hansikaparami"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-icon">in</span>
            <h3>LinkedIn</h3>
            <p>Let's connect</p>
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
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <ellipse cx="6" cy="12" rx="5" ry="5" />
                <ellipse cx="16" cy="12" rx="3" ry="5" />
                <ellipse cx="22" cy="12" rx="1" ry="4.5" />
              </svg>

            </span>

            <h3>Medium</h3>
            <p>Read my articles</p>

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

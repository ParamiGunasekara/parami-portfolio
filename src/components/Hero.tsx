
import './Hero.css'

function Hero() {
  return (
    <main id="home" className="minimal-hero">

      <div className="minimal-hero-content">

        <div className="minimal-hero-greeting">
          <span className="greeting-line" />
          HELLO, I'M
        </div>

        <h1 className="minimal-hero-name">
          Parami Gunasekara<span>.</span>
        </h1>

        <h2 className="minimal-professional-title">
          DevOps &amp; Cloud
          <br />
          Enthusiast.
        </h2>

        <div className="minimal-education">

          <p className="minimal-degree">
            Industrial Information Technology Undergraduate
          </p>

          <div className="minimal-university">

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 10 12 5 2 10l10 5 10-5Z" />
              <path d="M6 12v5c4 3 8 3 12 0v-5" />
              <path d="M22 10v6" />
            </svg>

            <span>
              Uva Wellassa University of Sri Lanka
            </span>

          </div>

        </div>

        <div className="minimal-hero-divider" />

        <p className="minimal-hero-description">
          Exploring cloud infrastructure, automation
          and reliable systems through hands-on projects.
        </p>

        <div className="minimal-hero-actions">

          <a
            href="#projects"
            className="minimal-project-button"
          >
            Explore Projects
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://github.com/ParamiGunasekara"
            target="_blank"
            rel="noopener noreferrer"
            className="minimal-social-button"
            aria-label="GitHub Profile"
            title="GitHub Profile"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 19 5a5 5 0 0 0-.1-3.7S17.7 1 15 2.8a13 13 0 0 0-6 0C6.3 1 5.1 1.3 5.1 1.3A5 5 0 0 0 5 5a5.3 5.3 0 0 0-1.3 3.7c0 5.3 3.2 6.5 6.2 6.8A3.4 3.4 0 0 0 9 18.1V22" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/hansikaparami"
            target="_blank"
            rel="noopener noreferrer"
            className="minimal-social-button"
            aria-label="LinkedIn Profile"
            title="LinkedIn Profile"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5.2 7.8H1.8V22h3.4V7.8ZM3.5 2A2 2 0 1 0 3.5 6a2 2 0 0 0 0-4ZM8.5 7.8V22h3.4v-7.9c0-4.4 5.5-4.8 5.5 0V22H21v-9.2c0-7.2-7.6-7-9.1-3.5V7.8H8.5Z" />
            </svg>
          </a>

        </div>

      </div>

      <div className="minimal-hero-visual">

        <div className="minimal-photo-frame">

          <img
            src="/images/profile.jpeg"
            alt="Parami Gunasekara"
            className="minimal-hero-photo"
          />

        </div>

      </div>

    </main>
  )
}

export default Hero

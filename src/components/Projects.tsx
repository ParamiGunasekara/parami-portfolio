
import { useState } from 'react'
import { projects } from './projectsData'
import './Projects.css'

function Projects() {
  const [activeProject, setActiveProject] = useState(0)

  const project = projects[activeProject]

  return (
    <section id="projects" className="project-section">

      <p className="section-label">
        HANDS-ON EXPERIENCE
      </p>

      <h2 className="section-title">
        My Project <span>Workspace.</span>
      </h2>

      <div className="project-workspace">

        {/* Window title bar */}

        <div className="workspace-titlebar">

          <div className="workspace-window-dots">
            <span className="window-dot red" />
            <span className="window-dot yellow" />
            <span className="window-dot green" />
          </div>

          <span className="workspace-window-title">
            Project Workspace
          </span>

          <span className="workspace-window-icon">
            {'>_'}
          </span>

        </div>

        <div className="workspace-main">

          {/* Project Explorer */}

          <aside className="workspace-sidebar">

            <p className="workspace-sidebar-title">
              EXPLORER
            </p>

            <div className="workspace-folder-heading">
              <span>⌄</span>
              PROJECTS
            </div>

            <div className="workspace-project-list">

              {projects.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`workspace-project-item ${
                    activeProject === index ? 'active' : ''
                  }`}
                  onClick={() => setActiveProject(index)}
                  aria-pressed={activeProject === index}
                  aria-controls="workspace-project-details"
                >

                  <svg
                    className="workspace-folder-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
                    {activeProject === index && (
                      <path d="M3 10h18" />
                    )}
                  </svg>

                  <span>{item.name}</span>

                </button>
              ))}

            </div>

          </aside>

          {/* README Editor */}

          <div className="workspace-editor">

            <div className="workspace-editor-tabs">

              <div className="workspace-editor-tab">
                <span className="markdown-icon">M↓</span>
                README.md
              </div>

            </div>

            <div className="workspace-breadcrumb">
              projects
              <span> / </span>
              {project.folder}
              <span> / </span>
              README.md
            </div>

            <article
              id="workspace-project-details"
              className="workspace-project-content"
            >

              <div
                key={project.id}
                className="workspace-project-preview"
              >

                <div className="workspace-project-meta">

                  <span className="workspace-category">
                    {project.category}
                  </span>

                  <span
                    className={`workspace-status ${
                      project.status === 'Deployed'
                        ? 'deployed'
                        : project.status === 'In Development'
                        ? 'development'
                        : 'implemented'
                    }`}
                  >
                    <span className="workspace-status-dot" />
                    {project.status}
                  </span>

                </div>

                <h3 className="workspace-project-name">
                  {project.name}
                </h3>

                <p className="workspace-description">
                  {project.description}
                </p>

                <div className="workspace-content-divider" />

                <h4 className="workspace-content-heading">
                  <span>##</span> Key Features
                </h4>

                <ul className="workspace-features">

                  {project.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">›</span>
                      {feature}
                    </li>
                  ))}

                </ul>

                <h4 className="workspace-content-heading">
                  <span>##</span> Technologies
                </h4>

                <div className="workspace-technologies">

                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="workspace-tech-tag"
                    >
                      {technology}
                    </span>
                  ))}

                </div>

                <div className="workspace-project-actions">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="workspace-source-button"
                    >

                      <svg
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.65 0c2.15-1.46 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
                      </svg>

                      View Repository ↗

                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="workspace-live-button"
                    >
                      Live Website ↗
                    </a>
                  )}

                  {!project.github && (
                    <span className="workspace-repo-note">
                      Repository link not available yet
                    </span>
                  )}

                </div>

              </div>

            </article>

          </div>

        </div>

        {/* Decorative Terminal Preview */}

        <div className="workspace-terminal">

          <div className="workspace-terminal-header">
            TERMINAL — PREVIEW
          </div>

          <div className="workspace-terminal-body">

            <p>
              <span className="workspace-terminal-user">
                parami@portfolio
              </span>

              <span className="workspace-terminal-path">
                :~/projects$
              </span>

              {' '}cd {project.folder}
            </p>

            <p>
              <span className="workspace-terminal-prompt">
                $
              </span>

              {' '}cat README.md

              <span className="workspace-terminal-cursor" />

            </p>

          </div>

        </div>

        {/* Bottom Status Bar */}

        <div className="workspace-statusbar">

          <div className="workspace-statusbar-left">
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="6" cy="5" r="2" />
              <circle cx="6" cy="19" r="2" />
              <circle cx="18" cy="5" r="2" />
              <path d="M6 7v10M18 7c0 6-4 6-12 6" />
            </svg>

            <span>main</span>
          </div>

          <span className="workspace-project-count">
            {activeProject + 1} of {projects.length} projects
          </span>

          <span>Markdown</span>

        </div>

      </div>

    </section>
  )
}

export default Projects

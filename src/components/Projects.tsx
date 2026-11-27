
import { useRef, useState } from 'react'
import { projects } from './projectsData'
import type { Project } from './projectsData'
import './Projects.css'

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.65 0c2.15-1.46 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

function ProjectIcon({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="25"
      height="25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === 'taskflow' ? (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </>
      ) : id === 'springboot-cicd' ? (
        <>
          <rect x="3" y="3" width="6" height="6" rx="1" />
          <rect x="15" y="15" width="6" height="6" rx="1" />
          <path d="M6 9v9h9M15 6h6M18 3v6" />
        </>
      ) : id === 'linux-toolkit' ? (
        <>
          <rect x="3" y="3" width="18" height="7" rx="2" />
          <rect x="3" y="14" width="18" height="7" rx="2" />
          <path d="M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5" />
        </>
      ) : id === 'linux-python-lab' ? (
        <>
          <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
        </>
      ) : (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M8 9v11" />
        </>
      )}
    </svg>
  )
}

function ProjectStatus({ status }: { status: Project['status'] }) {
  const statusClass =
    status === 'Deployed'
      ? 'deployed'
      : status === 'In Development'
      ? 'development'
      : 'implemented'

  return (
    <span className={`project-status ${statusClass}`}>
      <span className="project-status-dot" />
      {status}
    </span>
  )
}

function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null)

  const dialogRef = useRef<HTMLDialogElement>(null)

  function openProject(project: Project) {
    setSelectedProject(project)
    dialogRef.current?.showModal()
  }

  function closeProject() {
    dialogRef.current?.close()
  }

  return (
    <section id="projects" className="project-section">

      <p className="section-label">
        HANDS-ON EXPERIENCE
      </p>

      <h2 className="section-title">
        My <span>Projects.</span>
      </h2>

      <p className="project-section-description">
        Exploring DevOps, cloud infrastructure, automation,
        and application deployment through hands-on projects.
      </p>

      <div className="project-card-grid">

        {projects.map((project) => (
          <article
            key={project.id}
            className="minimal-project-card"
          >

            <div className="project-card-top">

              <div className="project-card-icon">
                <ProjectIcon id={project.id} />
              </div>

              <ProjectStatus status={project.status} />

            </div>

            <p className="project-card-category">
              {project.category}
            </p>

            <h3 className="project-card-name">
              {project.name}
            </h3>

            <p className="project-card-description">
              {project.description}
            </p>

            <div className="project-card-technologies">

              {project.technologies.slice(0, 4).map((technology) => (
                <span
                  key={technology}
                  className="project-tech-tag"
                >
                  {technology}
                </span>
              ))}

              {project.technologies.length > 4 && (
                <span className="project-tech-tag">
                  +{project.technologies.length - 4}
                </span>
              )}

            </div>

            <div className="project-card-footer">

              <button
                type="button"
                className="project-view-button"
                onClick={() => openProject(project)}
                aria-haspopup="dialog"
              >
                View Project
                <ArrowIcon />
              </button>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github-link"
                  aria-label={`View ${project.name} on GitHub`}
                  title="View GitHub Repository"
                >
                  <GitHubIcon />
                </a>
              )}

            </div>

          </article>
        ))}

      </div>

      {/* Project Details Popup */}

      <dialog
        ref={dialogRef}
        className="project-details-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeProject()
          }
        }}
      >

        {selectedProject && (
          <div className="project-dialog-content">

            <button
              type="button"
              className="project-dialog-close"
              onClick={closeProject}
              aria-label="Close project details"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="project-dialog-header">

              <div className="project-card-icon">
                <ProjectIcon id={selectedProject.id} />
              </div>

              <ProjectStatus status={selectedProject.status} />

            </div>

            <p className="project-card-category">
              {selectedProject.category}
            </p>

            <h3 id="project-dialog-title">
              {selectedProject.name}
            </h3>

            <p className="project-dialog-description">
              {selectedProject.description}
            </p>

            <div className="project-dialog-divider" />

            <h4>Key Features</h4>

            <ul className="project-dialog-features">

              {selectedProject.features.map((feature) => (
                <li key={feature}>
                  {feature}
                </li>
              ))}

            </ul>

            <h4>Technologies</h4>

            <div className="project-dialog-technologies">

              {selectedProject.technologies.map((technology) => (
                <span
                  key={technology}
                  className="project-tech-tag"
                >
                  {technology}
                </span>
              ))}

            </div>

            <div className="project-dialog-actions">

              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-repository-button"
                >
                  <GitHubIcon />
                  View Repository
                  <ArrowIcon />
                </a>
              )}

              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-button"
                >
                  Live Website
                  <ArrowIcon />
                </a>
              )}

            </div>

          </div>
        )}

      </dialog>

    </section>
  )
}

export default Projects

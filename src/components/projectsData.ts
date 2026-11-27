
export interface Project {
  id: string
  name: string
  folder: string
  category: string
  status: 'Implemented Features' | 'In Development' | 'Deployed'
  description: string
  features: string[]
  technologies: string[]
  github?: string
  live?: string
}

export const projects: Project[] = [
  {
    id: 'taskflow',
    name: 'TaskFlow — Dockerized Full-Stack Task Manager',
    folder: 'dockerized-task-manager',
    category: 'Cloud & Containerization',
    status: 'Deployed',
    description:
      'A containerized full-stack task management application featuring automated testing, Docker image publishing, and deployment to AWS EC2.',
    features: [
      'Task creation, retrieval, updating, and deletion',
      'Multi-container deployment using Docker Compose',
      'Persistent MySQL storage using Docker volumes',
      'NGINX reverse proxy configuration',
      'Automated testing and GHCR image publishing with GitHub Actions',
      'Manual deployment to AWS EC2 using Docker Compose',
    ],
    technologies: [
      'Docker',
      'Docker Compose',
      'NGINX',
      'Node.js',
      'MySQL',
      'GitHub Actions',
      'GHCR',
      'AWS EC2',
    ],
    github:
      'https://github.com/ParamiGunasekara/dockerized-task-manager',
  },

  {
    id: 'springboot-cicd',
    name: 'Spring Boot CI/CD Pipeline Comparison',
    folder: 'springboot-cicd-comparison',
    category: 'CI/CD & Automation',
    status: 'In Development',
    description:
      'A DevOps project using a Spring Boot Incident Reporting System to practice build automation, testing, containerization, and CI/CD platform comparison.',
    features: [
      'Incident reporting REST API',
      'Incident status and severity management',
      'Input validation and application health monitoring',
      'Automated tests using Maven and JUnit',
      'Multi-stage Dockerfile for application containerization',
      'Planned CI/CD comparisons across GitHub Actions, GitLab CI/CD, Jenkins, and Azure DevOps',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Maven',
      'JUnit',
      'H2 Database',
      'Docker',
    ],
    github:
      'https://github.com/ParamiGunasekara/springboot-cicd-comparison',
  },

  {
    id: 'linux-toolkit',
    name: 'Linux Server Toolkit',
    folder: 'linux-server-toolkit',
    category: 'Linux & Automation',
    status: 'Implemented Features',
    description:
      'A Bash-based Linux toolkit for practicing server administration, resource monitoring, and operational automation.',
    features: [
      'Server uptime and resource monitoring',
      'CPU, memory, disk and process monitoring',
      'Disk usage alerts',
      'Log monitoring using Linux commands',
      'Version control using Git and GitHub',
    ],
    technologies: [
      'Linux',
      'Bash',
      'Git',
      'GitHub',
    ],
    github:
      'https://github.com/ParamiGunasekara/linux-server-toolkit',
  },

  {
    id: 'linux-python-lab',
    name: 'Linux & Python Deployment Lab',
    folder: 'linux-python-deployment-lab',
    category: 'Linux & Deployment',
    status: 'In Development',
    description:
      'A hands-on learning lab for Linux fundamentals, project organization, version control, and future Python application deployment.',
    features: [
      'Linux file and directory management',
      'Structured application and script directories',
      'Git and GitHub version control',
      'SSH-based Linux environment access',
      'Planned Python deployment and automation',
    ],
    technologies: [
      'Linux',
      'Python',
      'Bash',
      'Git',
      'GitHub',
      'SSH',
    ],
    github:
      'https://github.com/ParamiGunasekara/linux-python-deployment-lab',
  },

  {
    id: 'personal-portfolio',
    name: 'Personal Portfolio',
    folder: 'parami-portfolio',
    category: 'Web Development & Deployment',
    status: 'Deployed',
    description:
      'A responsive portfolio showcasing technical skills, DevOps projects, certifications, leadership experience, and achievements.',
    features: [
      'Responsive React and TypeScript interface',
      'Reusable component architecture',
      'Interactive leadership and achievement sections',
      'GitHub version control',
      'Automated deployments through Vercel',
    ],
    technologies: [
      'React',
      'TypeScript',
      'CSS',
      'Vite',
      'GitHub',
      'Vercel',
    ],
    github:
      'https://github.com/ParamiGunasekara/parami-portfolio',
    live:
      'https://parami-portfolio-azure.vercel.app/',
  },
]

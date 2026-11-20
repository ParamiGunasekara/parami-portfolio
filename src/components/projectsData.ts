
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
    id: 'linux-toolkit',

    name: 'Linux Server Toolkit',

    folder: 'linux-server-toolkit',

    category: 'Linux & Automation',

    status: 'Implemented Features',

    description:
      'A Linux-based toolkit built using Bash scripting to explore server administration, resource monitoring, and operational automation.',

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
    id: 'docker-task-manager',

    name: 'Dockerized Task Manager',

    folder: 'dockerized-task-manager',

    category: 'Containerization',

    status: 'In Development',

    description:
      'A full-stack task management application being developed to explore Docker, containerized services, database persistence, and application deployment.',

    features: [
      'Node.js backend development',
      'MySQL database environment preparation',
      'Docker volume setup for persistent storage',
      'Planned Docker Compose integration',
      'Planned NGINX reverse proxy configuration',
    ],

    technologies: [
      'Docker',
      'Docker Compose',
      'Node.js',
      'MySQL',
      'NGINX',
    ],
  },

  {
    id: 'linux-python-lab',

    name: 'Linux & Python Deployment Lab',

    folder: 'linux-python-deployment-lab',

    category: 'Linux & Deployment',

    status: 'In Development',

    description:
      'A hands-on learning lab focused on Linux fundamentals, structured project environments, version control, and future Python application deployment.',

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
      'A responsive personal portfolio developed to showcase my technical skills, projects, certifications, leadership experience, and achievements.',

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

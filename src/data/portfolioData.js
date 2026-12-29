export const profile = {
  name: 'Vanshika Raj',
  brand: 'Vanshika',
  initials: 'VR',
  email: 'guptabrinda661@gmail.com',
  github: 'https://github.com/vanshika11267',
  linkedin: 'https://www.linkedin.com/in/vanshika-raj-4167ba344',
  resumePath: '/resume.pdf',
  resumeFileName: 'Vanshika-Raj-Resume.pdf',
  college: 'Technocrats Institute of Technology, Bhopal',
  degree: 'B.Tech – Computer Science Engineering',
  year: 'Third Year',
  cgpa: '8.29',
  certificationCount: '03',
}

export const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const roles = [
  'Aspiring Software Developer',
  'Frontend Developer',
  'React.js Developer',
  'Java Programmer',
]

export const skillCategories = [
  {
    title: 'Programming Languages',
    icon: 'Code2',
    description: 'Core languages for problem solving and application logic.',
    items: ['Java', 'JavaScript'],
  },
  {
    title: 'Frontend',
    icon: 'Layout',
    description: 'Building responsive, accessible, and interactive interfaces.',
    items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: 'Server',
    description: 'Creating server-side logic and RESTful API workflows.',
    items: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    icon: 'Database',
    description: 'Storing, querying, and managing application data.',
    items: ['MongoDB'],
  },
  {
    title: 'Tools',
    icon: 'Wrench',
    description: 'Development platforms and collaboration tools.',
    items: ['Git & GitHub', 'Salesforce'],
  },
]

export const projects = [
  {
    number: '01',
    title: 'StudentHub',
    subtitle: 'Student Management Dashboard',
    description:
      'A student dashboard application designed to manage courses, assignments, attendance, timetable, and academic activities in one unified workspace.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/vanshika11267',
    liveDemo: null,
    status: null,
    icon: 'GraduationCap',
    gradient:
      'from-blue-100 via-sky-100 to-blue-300 dark:from-blue-950 dark:via-slate-900 dark:to-blue-900',
  },
  {
    number: '02',
    title: 'Calculator',
    subtitle: 'Calculator Web Application',
    description:
      'A responsive web calculator featuring dark and light themes, calculation history, and accurate mathematical expression support.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Math.js'],
    github: 'https://github.com/vanshika11267/calculator',
    liveDemo: null,
    status: null,
    icon: 'Calculator',
    gradient:
      'from-sky-100 via-blue-100 to-indigo-200 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950',
  },
  {
    number: '03',
    title: 'AI-Powered Document Intelligence & Research Assistant',
    subtitle: 'AI Research & Document Workspace',
    description:
      'An in-progress intelligent assistant designed to upload, organize, summarize, and query academic and technical documents for faster research workflows.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Generative AI'],
    github: null,
    liveDemo: null,
    status: 'In Progress',
    icon: 'FileSearch',
    gradient:
      'from-indigo-100 via-blue-100 to-cyan-200 dark:from-indigo-950 dark:via-slate-900 dark:to-cyan-950',
  },
]

export const certifications = [
  {
    title: 'AI Foundation Associate',
    provider: 'Oracle',
    number: '01',
  },
  {
    title: 'Data Science Professional',
    provider: 'Oracle',
    number: '02',
  },
  {
    title: 'Generative AI Professional',
    provider: 'Oracle',
    number: '03',
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const personalInfo = {
  name: 'Sameh AbuHejleh',
  title: 'Full Stack Developer',
  tagline: 'Hi, I am',
  description:
    'Passionate about building immersive, modern and meaningful digital experiences with a blend of creativity, design, and powerful clean code.',
  email: 'samehabuhejleh1996@gmail.com',
  phone: '+962786177511',
  birthday: 'April 1, 1996',
  location: 'Al-Zarqa, Jordan',
  linkedin: 'https://www.linkedin.com/in/samehabuhejleh-9b95611b7',
  github: 'https://github.com/samehabuhejleh',
  cv: '/Sameh_AbuHejleh_CV.pdf',
  photo: '/Sameh_abuhejleh.jpeg',
};

export const aboutContent = {
  subtitle: 'About Me',
  title: 'Who I Am',
  paragraphs: [
    'Web Developer with 3+ years of professional experience building production applications using PHP Laravel and WordPress.',
    'Specialized in back-end development, database design, and full-stack web solutions.',
    'Developed a comprehensive HR and financial management dashboard serving multiple users and transaction workflows.',
    'Strong foundation in modern web architecture, client collaboration, and software engineering best practices.',
    'Bilingual in Arabic and English with professional certifications in PHP, Laravel, and WordPress.',
  ],
};

export const education = {
  degree: 'Bachelor of Science in Computer Information Systems',
  institution: 'Al Al-Bayt University, Jordan',
  period: '2016 – 2020',
};

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Good written and spoken proficiency' },
];

export const experience = {
  title: 'Web Developer',
  company: 'CSC Beyond',
  location: 'Amman, Jordan',
  period: 'May 2023 – Present',
  responsibilities: [
    'Develop and maintain production websites and applications using PHP Laravel and WordPress.',
    'Build comprehensive HR and financial management dashboards.',
    'Implement user management and role-based access control.',
    'Design databases and develop RESTful APIs.',
    'Build full-stack features from database to deployment.',
    'Collaborate with teams to optimize performance and improve user experience.',
    'Work with Git, scalable architecture, and production deployments.',
  ],
};

export const projects = [
  {
    id: 1,
    title: 'OneMinute Dashboard',
    subtitle: 'Production HR & Finance System',
    description:
      'Comprehensive HR and financial management dashboard built with Laravel.',
    stack: ['Laravel', 'PHP', 'MySQL', 'OOP', 'Git'],
    website: null,
    github: null,
    video: '/Oneminute_Video.mp4',
    gradient: 'from-primary to-emerald-600',
  },
  {
    id: 2,
    title: 'Moud Perfumes',
    subtitle: 'moudperfumes.com',
    description: 'Full WooCommerce e-commerce website.',
    stack: ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'Elementor'],
    website: 'https://moudperfumes.com',
    github: null,
    gradient: 'from-secondary to-amber-500',
  },
  {
    id: 3,
    title: 'Al Nabi Store',
    subtitle: 'alannabi.dev3.prodevr.com',
    description: 'Retail storefront with custom WordPress development.',
    stack: ['WordPress', 'PHP', 'MySQL', 'Custom Plugins'],
    website: 'https://alannabi.dev3.prodevr.com',
    github: null,
    gradient: 'from-teal-600 to-primary',
  },
  {
    id: 4,
    title: 'Tebyan Platform',
    subtitle: 'tebyan.dev3.prodevr.com',
    description: 'Community content management platform.',
    stack: ['WordPress', 'PHP', 'MySQL', 'Community Features'],
    website: 'https://tebyan.dev3.prodevr.com',
    github: null,
    gradient: 'from-emerald-700 to-teal-500',
  },
];

export const skillCategories = [
  {
    title: 'Languages & Frameworks',
    skills: ['PHP', 'Laravel', 'JavaScript', 'jQuery', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    title: 'Database & Backend',
    skills: [
      'MySQL',
      'OOP',
      'RESTful APIs',
      'JSON',
      'AJAX',
      'Web API Integration',
      'Database Optimization',
    ],
  },
  {
    title: 'Content Management',
    skills: [
      'WordPress',
      'WooCommerce',
      'Elementor',
      'Theme Development',
      'Plugin Configuration',
    ],
  },
  {
    title: 'HR & Business Logic',
    skills: [
      'User Management',
      'RBAC',
      'Financial Transactions',
      'Workflow Automation',
    ],
  },
  {
    title: 'Tools & Practices',
    skills: [
      'Git',
      'GitHub',
      'MySQL Workbench',
      'Responsive Design',
      'Clean Code',
      'Client Collaboration',
      'Production Deployment',
    ],
  },
];

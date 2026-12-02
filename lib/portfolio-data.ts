export const PROFILE = {
  name: 'Ariha Shree',
  logoName: 'Ariha',
  logoSuffix: '.shree',
  location: 'Dhanbad, India',
  institution: 'VIT Bhopal',
  degree: 'B.Tech. Computer Science and Engineering',
  expectedGraduation: '2028',
  cgpa: '8.62/10',
  email: 'arihashree@gmail.com',
  github: 'https://github.com/Ariha1510',
  linkedin: 'https://www.linkedin.com/in/ariha-shree-5505b9335',
  resume: '/Ariha_Shree_Resume.pdf',
}

export const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    icon: 'code',
    badges: ['Java', 'Python', 'C++', 'SQL', 'R'],
  },
  {
    title: 'Frontend Development',
    icon: 'layout',
    badges: ['React.js', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    icon: 'server',
    badges: ['Node.js', 'Express.js'],
  },
  {
    title: 'Databases & Cloud',
    icon: 'database',
    badges: ['PostgreSQL', 'Supabase', 'MongoDB', 'AWS'],
  },
  {
    title: 'Data Science',
    icon: 'chart',
    badges: ['NumPy', 'Pandas', 'SciPy', 'scikit-learn'],
  },
]

export const PROJECTS = [
  {
    name: 'CASHLENS',
    type: 'Personal finance',
    problem:
      'Keeping track of everyday spending can be tedious when receipts and expenses need to be entered by hand.',
    overview:
      'An AI-powered finance tracker that brings receipt capture, budget insights, and an offline-friendly workflow together.',
    contributions: [
      'Built 15+ reusable React components for budgeting, transaction tracking, and insights.',
      'Designed a PostgreSQL data model with 6+ entities and row-level security.',
      'Integrated receipt OCR, AI budget predictions, offline sync, and a chatbot.',
    ],
    features: [
      'OCR receipt scanning',
      'Budget predictions',
      'Offline sync and finance chatbot',
      'Gamified finance habits',
    ],
    technologies: ['React', 'Supabase', 'PostgreSQL', 'Tesseract.js', 'Chart.js'],
    repository: 'https://github.com/Ariha1510/CASHLENS',
    logo: 'https://raw.githubusercontent.com/Ariha1510/CASHLENS/main/client/public/logo.png',
    accent: 'green',
  },
  {
    name: 'Nirantar Health Card',
    type: 'Healthcare',
    problem:
      'Patient, appointment, and lab workflows need a dependable way to manage information and share records securely.',
    overview:
      'A healthcare management platform with patient, appointment, and lab workflows, plus QR-based sharing of health records.',
    contributions: [
      'Built 12+ responsive React components and 55+ REST APIs.',
      'Created a PostgreSQL schema with 6+ entities and indexing for booking workflows.',
      'Implemented QR-based record sharing with JWT authorization across four user roles.',
    ],
    features: [
      'Patient, appointment, and lab management',
      'QR-based health record sharing',
      'JWT authorization and role-based access',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'JWT'],
    repository: 'https://github.com/Ariha1510/health_card_app',
    logo: 'https://raw.githubusercontent.com/Ariha1510/health_card_app/master/logo.png',
    accent: 'cyan',
  },
  {
    name: 'Rent Relief Navigator',
    type: 'Rental analysis',
    problem:
      'Comparing rental properties and identifying suspicious listings can involve lengthy manual research.',
    overview:
      'An AI-powered rental intelligence platform combining property evaluation, scam detection, and rental cost analysis.',
    contributions: [
      'Built a property evaluation flow that turns a 10–15 hour manual process into an analysis of under 10 seconds.',
      'Engineered scam-detection logic for common rental fraud signals.',
      'Designed a cost analysis engine to surface hidden rental expenses.',
    ],
    features: [
      'Rental property evaluation',
      'Scam detection',
      'Hidden-cost analysis',
      'Designed to scale from four metro cities to 50+ cities',
    ],
    technologies: ['React', 'Python', 'Algorithms', 'Analytics'],
    repository: 'https://github.com/Ariha1510/RENT-RELIEF-NAVIGATOR',
    logo: 'https://raw.githubusercontent.com/Ariha1510/RENT-RELIEF-NAVIGATOR/main/public/rent-relief-navigator.png',
    accent: 'violet',
  },
]

export const ACTIVITIES = [
  {
    category: 'Leadership',
    title: 'Microsoft Club Content Team Lead',
    description:
      'Directing club initiatives, technical publications, and content strategy.',
    period: '2025–present',
    icon: 'leadership',
  },
  {
    category: 'Hackathons',
    title: 'CODE GARUDA 4.0 & VAINATEYA 3.0',
    description: 'Organized both hackathons at VIT Bhopal.',
    icon: 'trophy',
  },
  {
    category: 'Activity',
    title: 'Bharat Academix CodeQuest',
    description:
      'Led project conceptualization and the technical idea submission.',
    icon: 'lightbulb',
  },
  {
    category: 'Certification',
    title: 'Oracle Certified Foundations Associate',
    description:
      'Certification covering database and cloud fundamentals.',
    icon: 'award',
  },
  {
    category: 'Certification',
    title: 'MongoDB Associate Database Administrator',
    description: 'Certification score: 85/100.',
    icon: 'database',
  },
]

export const LEARNING_INTERESTS = [
  'Data Structures and Algorithms in Java',
  'Full-Stack Development',
  'Intelligent Agents and AI Applications',
  'Software Engineering Fundamentals',
]

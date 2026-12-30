export const PROFILE = {
  name: 'Tejaswini Sushma Chamana',
  brandName: 'Tejaswini Sushma',
  shortName: 'Tejaswini',
  initials: 'TS',
  profileImage: `${import.meta.env.BASE_URL}profile.jpg`,
  role: 'Computer Science & Engineering Student',
  focus: 'AI | Machine Learning | Data Analytics | Software Development',
  location: 'India',
  email: 'chamanasushma@gmail.com',
  phone: '+91-9392253507',
  phoneHref: 'tel:+919392253507',
  resumePath: `${import.meta.env.BASE_URL}Tejaswini_Sushma_Chamana_Resume.pdf`,
  resumeFilename: 'Tejaswini_Sushma_Chamana_Resume.pdf',
  heroDescription:
    'Computer Science undergraduate with a strong academic record and hands-on experience in Python, SQL, Machine Learning, and Data Analytics. Interested in developing AI-based applications, interactive dashboards, and data-driven solutions.',
  contactDescription:
    "I'm open to learning opportunities, internships, collaborative projects, and connecting with professionals in the technology field.",
  links: {
    linkedin: 'https://linkedin.com/in/tejaswini-sushma-chamana',
    github: 'https://github.com/sushmacse',
    leetcode: 'https://leetcode.com/u/TejaswiniSushmaChamana/',
    hackerrank: 'https://hackerrank.com/tejaswinisushma2',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const FOOTER_NAV_COL_1 = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
] as const;

export const FOOTER_NAV_COL_2 = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Internship', href: '#internship' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm Tejaswini Sushma Chamana, a B.Tech Computer Science and Engineering undergraduate at Swarnandhra College of Engineering and Technology.",
  'I have a strong academic background and hands-on experience in Python, SQL, Machine Learning, Data Analytics, and AI-based application development.',
  'I enjoy building intelligent applications, creating interactive dashboards, solving programming problems, and participating in hackathons.',
  'I am continuously improving my technical skills and exploring new technologies to develop innovative and practical solutions.',
] as const;

export interface HighlightCard {
  title: string;
  primary: string;
  secondary?: string;
  icon: 'graduation' | 'barChart' | 'trophy' | 'award';
}

export const ABOUT_HIGHLIGHTS: HighlightCard[] = [
  {
    title: 'Academic Excellence',
    primary: '9.32 CGPA in B.Tech',
    icon: 'graduation',
  },
  {
    title: 'Data Analytics',
    primary: '2-Month Internship',
    secondary: '120 Hours',
    icon: 'barChart',
  },
  {
    title: 'Hackathon Achievement',
    primary: 'First Prize',
    secondary: 'IET Hyderabad Local Network Hackathon',
    icon: 'trophy',
  },
  {
    title: 'National-Level Recognition',
    primary: 'Top 50 Finalist',
    secondary: 'Siddharth College National-Level Hackathon',
    icon: 'award',
  },
];

export interface EducationItem {
  qualification: string;
  institution: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
}

export const EDUCATION: EducationItem[] = [
  {
    qualification: 'B.Tech – Computer Science and Engineering',
    institution: 'Swarnandhra College of Engineering and Technology',
    duration: '2023–2027',
    scoreLabel: 'CGPA',
    scoreValue: '9.32',
  },
  {
    qualification: 'Intermediate – MPC',
    institution: 'Sri Surya Junior College',
    duration: '2021–2023',
    scoreLabel: 'Percentage',
    scoreValue: '94%',
  },
  {
    qualification: 'Secondary Education',
    institution: 'SNS MPL High School',
    duration: '2020–2021',
    scoreLabel: 'Percentage',
    scoreValue: '95%',
  },
];

export interface SkillCategory {
  category: string;
  icon: 'code' | 'globe' | 'database' | 'brain' | 'wrench' | 'puzzle';
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming Languages',
    icon: 'code',
    skills: ['Python', 'Java', 'C'],
  },
  {
    category: 'Web Technologies',
    icon: 'globe',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    category: 'Database',
    icon: 'database',
    skills: ['MySQL'],
  },
  {
    category: 'AI and Machine Learning',
    icon: 'brain',
    skills: [
      'Machine Learning',
      'Retrieval-Augmented Generation (RAG)',
      'Large Language Models (LLMs)',
    ],
  },
  {
    category: 'Tools and Platforms',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Tableau', 'Weka'],
  },
  {
    category: 'Core Skills',
    icon: 'puzzle',
    skills: ['Problem Solving'],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  technologies: string[];
  previewType: 'ml-credit' | 'tableau-sales';
  githubUrl?: string;
  liveDemoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'farmer-credit-intelligence',
    title: 'AI-Based Farmer Credit Intelligence Platform',
    summary:
      'Built a predictive machine learning model for farmer credit score analysis.',
    details: [
      'Developed an AI-driven platform focused on predicting farmer credit scores using machine learning.',
      'Applied Python and Machine Learning workflows to structure analysis and generate interpretable credit risk evaluations.',
      'Designed around practical, data-driven decision support for agricultural credit assessment.',
    ],
    technologies: ['Python', 'Machine Learning'],
    previewType: 'ml-credit',
  },
  {
    id: 'food-sales-analysis-dashboard',
    title: 'Food Sales Analysis Dashboard',
    summary: 'Designed an interactive dashboard for business intelligence.',
    details: [
      'Created an interactive business intelligence dashboard in Tableau to visualize food sales data clearly.',
      'Structured views to help explore analytical findings and communicate trends effectively.',
      'Focused on clean visual hierarchy and intuitive data presentation.',
    ],
    technologies: ['Tableau'],
    previewType: 'tableau-sales',
  },
];

export const INTERNSHIP = {
  title: 'SmartBridge – Data Analytics with Tableau Intern',
  organization: 'SmartBridge (in collaboration with APSCHE)',
  mode: 'Short-Term Virtual Internship',
  duration: '2 Months (120 Hours)',
  technologies: ['Tableau', 'Data Analytics'],
  highlights: [
    'Completed a short-term virtual internship in Data Analytics with Tableau in collaboration with APSCHE.',
    'Developed data visualizations and dashboards to present analytical findings in a clear and understandable manner.',
  ],
};

export interface CertificationItem {
  title: string;
  organization: string;
  year?: string;
  verifyUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Oracle Cloud Infrastructure Foundations Associate',
    organization: 'Oracle',
    year: '2026',
  },
  {
    title: 'SmartBridge Internship – Data Analytics with Tableau',
    organization: 'SmartBridge',
    year: '2026',
  },
  {
    title: 'Redis Associate Developer',
    organization: 'Redis',
    year: '2026',
  },
  {
    title: 'TCS iON Career Edge – Young Professional',
    organization: 'TCS iON',
    year: '2025',
  },
  {
    title: 'NPTEL Certification – Software Project Management',
    organization: 'NPTEL',
  },
];

export interface WorkshopItem {
  title: string;
  organization: string;
  section?: string;
  year: string;
}

export const WORKSHOPS: WorkshopItem[] = [
  {
    title: 'Microsoft Deep Learning Workshop',
    organization: 'Falcon IT Training & Educational Services (FITES)',
    year: '2026',
  },
  {
    title: 'Cyber Security Workshop',
    organization: 'IEEE Computer Society',
    section: 'IEEE Vizag Bay Section',
    year: '2025',
  },
];

export interface AchievementItem {
  title: string;
  subtitle: string;
  detail?: string;
  year?: string;
  icon: 'trophy' | 'award' | 'cloud' | 'code' | 'terminal';
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'First Prize',
    subtitle: 'IET Hyderabad Local Network Hackathon',
    detail: 'VIT AP University',
    year: '2026',
    icon: 'trophy',
  },
  {
    title: 'Top 50 Finalist',
    subtitle: 'Siddharth College National-Level Hackathon',
    detail: 'Tirupati',
    year: '2026',
    icon: 'award',
  },
  {
    title: 'Google Cloud Arcade Skill Boost',
    subtitle: 'Participant',
    detail: '70+ Points',
    icon: 'cloud',
  },
  {
    title: 'LeetCode',
    subtitle: 'Solved up to 30 problems',
    icon: 'code',
  },
  {
    title: 'HackerRank',
    subtitle: 'Programming in C and Python',
    icon: 'terminal',
  },
];

export const CODING_PROFILES = [
  {
    label: 'LeetCode',
    href: PROFILE.links.leetcode,
    icon: 'leetcode' as const,
  },
  {
    label: 'HackerRank',
    href: PROFILE.links.hackerrank,
    icon: 'hackerrank' as const,
  },
  {
    label: 'GitHub',
    href: PROFILE.links.github,
    icon: 'github' as const,
  },
  {
    label: 'LinkedIn',
    href: PROFILE.links.linkedin,
    icon: 'linkedin' as const,
  },
];

export const SOFT_SKILLS = [
  { label: 'Leadership', icon: 'compass' as const },
  { label: 'Teamwork', icon: 'users' as const },
  { label: 'Adaptability', icon: 'refresh' as const },
];

export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export interface ProjectItem {
  number: string;
  category: string;
  name: string;
  summary: string;
  deliverables: string[];
  liveUrl: string;
  buttonLabel?: string;
  year: string;
  col1Images: [string, string];
  col2Image: string;
}

export interface DecorativeAsset {
  id: string;
  src: string;
  alt: string;
  className: string;
  delay: number;
  x: number;
  y: number;
  duration: number;
}

export const HERO_PORTRAIT_URL = '/avatar.gif';

export interface MarqueeTile {
  title: string;
  subtitle: string;
  gradient: string;
}

export const MARQUEE_ROW_1: MarqueeTile[] = [
  { title: 'Paperly', subtitle: 'AI Exam Papers', gradient: 'from-violet-700 via-fuchsia-600 to-cyan-400' },
  { title: 'CraftCV', subtitle: 'AI CV Maker', gradient: 'from-blue-700 via-violet-600 to-pink-500' },
  { title: 'AI Web Apps', subtitle: 'Build • Ship • Improve', gradient: 'from-emerald-600 via-cyan-500 to-blue-700' },
  { title: 'SilentDev', subtitle: 'AI Developer & Designer', gradient: 'from-zinc-800 via-violet-800 to-fuchsia-700' },
  { title: 'UI / UX', subtitle: 'Clean Mobile Interfaces', gradient: 'from-orange-500 via-pink-600 to-violet-700' },
  { title: 'Websites', subtitle: 'Responsive & Animated', gradient: 'from-cyan-500 via-blue-700 to-violet-800' },
];

export const MARQUEE_ROW_2: MarqueeTile[] = [
  { title: 'Modern Computer Academy', subtitle: 'Live Website', gradient: 'from-indigo-700 via-blue-600 to-cyan-400' },
  { title: 'ARscan', subtitle: '3D Product Viewing', gradient: 'from-fuchsia-700 via-purple-600 to-indigo-800' },
  { title: 'Graphic Design', subtitle: 'Digital Visuals', gradient: 'from-pink-600 via-rose-500 to-orange-400' },
  { title: 'MS Office', subtitle: 'English + Urdu Typing', gradient: 'from-teal-600 via-emerald-500 to-lime-400' },
  { title: 'More Coming Soon', subtitle: 'New AI Tools', gradient: 'from-violet-800 via-indigo-700 to-cyan-500' },
  { title: 'I Ship With AI', subtitle: 'SilentDev', gradient: 'from-zinc-900 via-purple-800 to-cyan-600' },
];

export const ABOUT_DECORATIVE_ASSETS: DecorativeAsset[] = [
  {
    id: 'moon',
    src: '/assets/asset-12.png',
    alt: '3D crescent moon render',
    className: 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',
    delay: 0.1,
    x: -80,
    y: 0,
    duration: 0.9,
  },
  {
    id: 'object',
    src: '/assets/asset-13.png',
    alt: '3D sculptural object render',
    className: 'w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',
    delay: 0.25,
    x: -80,
    y: 0,
    duration: 0.9,
  },
  {
    id: 'lego',
    src: '/assets/asset-11.png',
    alt: '3D modular brick icon',
    className: 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',
    delay: 0.15,
    x: 80,
    y: 0,
    duration: 0.9,
  },
  {
    id: 'group',
    src: '/assets/asset-10.png',
    alt: '3D geometric cluster composition',
    className: 'w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',
    delay: 0.3,
    x: 80,
    y: 0,
    duration: 0.9,
  },
];

export const ABOUT_PARAGRAPH =
  "I am Muhammad Adil Rehman, also known as SilentDev. I am an ICS student in 2nd year at Govt. Associate College Qadir Pur Raan, Multan, and an AI Developer & Designer. I build AI web apps, websites, and clean digital designs. I have HP LIFE certificates in AI for Beginners and Critical Thinking in the AI Era. I don't just use AI — I ship with it.";

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'AI Web Apps',
    description:
      'Useful AI-powered web tools and applications built for real tasks, clean interfaces, and practical results.',
  },
  {
    number: '02',
    name: 'Website Development',
    description:
      'Modern, responsive websites with strong layout, smooth animation, and a polished user experience.',
  },
  {
    number: '03',
    name: 'UI/UX Design',
    description:
      'Clean and attractive interfaces designed to be simple, clear, and easy to use on mobile and desktop.',
  },
  {
    number: '04',
    name: 'Graphic Design',
    description:
      'Creative visual designs for digital use, social media, and presentation.',
  },
  {
    number: '05',
    name: 'MS Office & Typing',
    description:
      'Complete MS Office work with English and Urdu typing for documents, records, papers, and school or office tasks.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'AI Web App',
    name: 'Paperly',
    year: 'Live',
    summary:
      'AI exam-paper generator for schools and colleges.',
    deliverables: ['AI Web App', 'Exam Papers', 'Schools & Colleges'],
    liveUrl: 'https://papergenerator007.lovable.app/',
    col1Images: [
      '/assets/project-paperly.svg',
      '/assets/project-paperly.svg',
    ],
    col2Image:
      '/assets/project-paperly.svg',
  },
  {
    number: '02',
    category: 'AI Web App',
    name: 'CraftCV',
    year: 'Live',
    summary:
      'AI CV maker with templates and PDF/Word export.',
    deliverables: ['AI Web App', 'CV Templates', 'PDF/Word Export'],
    liveUrl: 'https://craftcv-studio-342356550933.asia-east1.run.app/',
    col1Images: [
      '/assets/project-craftcv.svg',
      '/assets/project-craftcv.svg',
    ],
    col2Image:
      '/assets/project-craftcv.svg',
  },
  {
    number: '03',
    category: 'Website',
    name: 'Modern Computer Academy',
    year: 'Live',
    summary:
      'Website for Modern Computer Academy.',
    deliverables: ['Website', 'Modern Computer Academy'],
    liveUrl: 'https://moderncomputeracademy.vercel.app/',
    col1Images: [
      '/assets/project-academy.svg',
      '/assets/project-academy.svg',
    ],
    col2Image:
      '/assets/project-academy.svg',
  },
  {
    number: '04',
    category: 'In Development',
    name: 'ARscan',
    year: 'In Development',
    summary:
      'QR-based augmented reality platform to view products in 3D in your own room — no app needed.',
    deliverables: ['AR', '3D', 'In Development'],
    liveUrl: 'https://its-silentdev.vercel.app/#projects',
    buttonLabel: 'In Development',
    col1Images: [
      '/assets/project-arscan.svg',
      '/assets/project-arscan.svg',
    ],
    col2Image:
      '/assets/project-arscan.svg',
  },
  {
    number: '05',
    category: 'Coming Soon',
    name: 'More Coming Soon',
    year: 'Coming Soon',
    summary:
      'New AI tools and websites are in development. Follow my TikTok to see them first.',
    deliverables: ['AI Tools', 'Websites', 'Updates'],
    liveUrl: 'https://www.tiktok.com/@its_silentdev',
    buttonLabel: 'Follow Updates',
    col1Images: [
      '/assets/project-coming.svg',
      '/assets/project-coming.svg',
    ],
    col2Image:
      '/assets/project-coming.svg',
  },
];

export const PROFILE = {
  fullName: 'Muhammad Adil Rehman',
  brand: 'SilentDev',
  role: 'AI Developer & Designer',
  email: 'adilishere.001@gmail.com',
  phone: '0304 3416129',
  phoneHref: 'tel:+923043416129',
  location: 'Multan, Pakistan',
  cvUrl: '/Muhammad-Adil-Rehman-CV.pdf',
};

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', label: 'linkedin.com/in/silentdev', url: 'https://www.linkedin.com/in/silentdev' },
  { name: 'GitHub', label: 'github.com/its-silentdev', url: 'https://github.com/its-silentdev' },
  { name: 'Instagram', label: '@its_silentdev', url: 'https://www.instagram.com/its_silentdev/' },
  { name: 'TikTok', label: '@its_silentdev', url: 'https://www.tiktok.com/@its_silentdev' },
  { name: 'Facebook', label: 'Muhammad Adil Rehman', url: 'https://m.facebook.com/profile.php?id=61596764835286' },
];

export const STATS = [
  { value: '4', label: 'Live Projects' },
  { value: '1053/1200', label: 'Matric Marks' },
  { value: '2', label: 'Certifications' },
  { value: '100%', label: 'Self-Taught' },
];

export const EDUCATION = [
  {
    title: 'ICS — 2nd Year',
    place: 'Govt. Associate College Qadir Pur Raan, Multan',
    detail: 'Intermediate in Computer Science. 1st year passed.',
  },
  {
    title: 'Matriculation — Science',
    place: 'Govt. High School Basti Bohar, Multan',
    detail: 'Passed with 1053 / 1200 marks.',
  },
  {
    title: 'Certified Computer Course',
    place: 'Computer Course Graduate',
    detail: 'MS Office and professional computer work.',
  },
];

export const CERTIFICATES = [
  {
    title: 'AI for Beginners',
    issuer: 'HP LIFE',
    date: '7 Oct 2026',
    detail: 'Key AI concepts, business applications, data and ethics.',
    url: '/certificates/ai-for-beginners.pdf',
  },
  {
    title: 'Critical Thinking in the AI Era',
    issuer: 'HP LIFE',
    date: '7 Oct 2026',
    detail: 'Spotting distorted AI content, countering bias and practical fact-checking.',
    url: '/certificates/critical-thinking-ai.pdf',
  },
];

export const LANGUAGES = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Professional' },
  { name: 'Punjabi', level: 'Native' },
];

export const SKILLS = [
  'AI Web Apps',
  'Artificial Intelligence',
  'Web Development',
  'Mobile Application Development',
  'HTML',
  'CSS',
  'UI Design',
  'UX Design',
  'Graphic Design',
  'Microsoft Office',
  'Chatbot Development',
  'Typing',
  'Urdu Typing',
];

export const TOOLS = [
  'HTML',
  'CSS',
  'Tailwind CSS',
  'AI Prompting',
  'Lovable',
  'Vercel',
  'Cloud Run',
  'Canva',
  'MS Word',
  'MS Excel',
  'PowerPoint',
  'InPage Urdu',
  'Git',
  'GitHub',
];

export const STRENGTHS = [
  {
    title: 'Problem First',
    detail: 'I build to solve a real problem, not to show off features nobody asked for.',
  },
  {
    title: 'Bilingual',
    detail: 'Fluent work in English and Urdu — documents and content.',
  },
  {
    title: 'Always Learning',
    detail: 'Certified through HP LIFE and constantly shipping new projects to improve.',
  },
];

export const PROCESS = [
  { number: '01', title: 'Understand', detail: "We talk about the problem, who it's for and what success looks like." },
  { number: '02', title: 'Design', detail: 'I map the structure and design a clean, modern interface.' },
  { number: '03', title: 'Build', detail: 'I build it with AI-assisted workflows — fast, without cutting quality.' },
  { number: '04', title: 'Ship', detail: 'Tested, deployed live, and handed over with everything you need.' },
];

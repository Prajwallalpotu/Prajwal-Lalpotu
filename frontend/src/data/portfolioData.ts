import type {
  EducationItem,
  SkillItem,
  CourseItem,
  ProjectItem,
} from '../types';

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  type: string;
  description: string[];
  tags: string[];
}

export interface HackathonItem {
  year: string;
  name: string;
  result: string;
  description: string;
}

export const educationData: EducationItem[] = [
  {
    year: '2019',
    degree: '10th Secondary Education',
    institution: 'Sanjay Ghodawat Olympiad School',
    result: '75%',
    resultLabel: 'Percentage',
  },
  {
    year: '2021',
    degree: '12th Higher Secondary Education',
    institution: 'Sanjay Ghodawat Olympiad School',
    result: '91%',
    resultLabel: 'Percentage',
  },
  {
    year: '2021–2025',
    degree: 'B.E. in Computer Engineering',
    institution: 'I²IT, Pune (International Institute of IT)',
    result: '8.30',
    resultLabel: 'Final CGPA',
  },
];

export const experienceData: ExperienceItem[] = [
  {
    period: 'Jun 2025 – Present',
    role: 'Software Developer (SDE)',
    company: 'Persistent Systems',
    type: 'Full-Time (since Aug 23, 2025)',
    description: [
      'Contributing to Agentic AI development using Microsoft Autogen and Semantic Kernel for an intelligent Teams Bot.',
      'Set up the entire project architecture from scratch for the internal LEX learning platform.',
      'Integrated Azure DevOps for CI/CD pipelines and project tracking.',
      'Building scalable frontend features using ReactJS and Material UI.',
      'Started as intern on 3rd June 2025, converted to Full-Time on 23rd August 2025.',
    ],
    tags: ['React', 'Autogen', 'Semantic Kernel', 'Azure DevOps', 'Agentic AI', 'Node.js'],
  },
];

export const skillsData: SkillItem[] = [
  { name: 'React.js', percentage: 85 },
  { name: 'JavaScript', percentage: 85 },
  { name: 'TypeScript', percentage: 70 },
  { name: 'Node.js', percentage: 75 },
  { name: 'HTML & CSS', percentage: 90 },
  { name: 'MongoDB', percentage: 70 },
  { name: 'Python', percentage: 60 },
  { name: 'Figma', percentage: 65 },
];

export const coursesData: CourseItem[] = [
  { year: '2025', name: 'Java Programming', duration: 'IIT Bombay' },
  { year: '2023', name: 'Basics of React.js', duration: 'Coursera' },
  { year: '2023', name: 'JavaScript Fundamentals', duration: 'LearnX' },
  { year: '2022', name: 'C & C++ Programming', duration: 'IIT Bombay' },
  { year: '2022', name: 'HTML & CSS', duration: '1 month' },
  { year: '2022', name: 'JavaScript Basics', duration: '1 month' },
];

export const projectsData: ProjectItem[] = [
  {
    year: '2024',
    title: 'TestPrime – Test Management Platform',
    description:
      'Comprehensive test management platform for online assessments with test creation, participant management, real-time proctoring, and automated scoring with leaderboards.',
    githubUrl: 'https://testprime.vercel.app/',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    liveUrl: 'https://testprime.vercel.app/',
  },
  {
    year: '2024',
    title: 'UrbanFix – Pothole Detection System',
    description:
      'Web-based platform to detect and report potholes using AI (YOLOv8 + Roboflow) with automated email reporting to municipal authorities and complaint tracking.',
    githubUrl: 'https://urban-fix.vercel.app/login',
    tags: ['React', 'Flask', 'MongoDB', 'YOLOv8'],
    liveUrl: null,
  },
  {
    year: '2024',
    title: 'ImpactConnect – Volunteer Platform',
    description:
      'Social media platform where organisations and volunteers connect. Organisations post events, volunteers apply and manage their participation.',
    githubUrl: 'https://impact-connect-client.vercel.app/',
    tags: ['React', 'Node.js', 'MongoDB'],
    liveUrl: 'https://impact-connect-client.vercel.app/',
  },
  {
    year: '2023',
    title: 'AcrossWorld – Geospatial Social App',
    description:
      'React.js web application integrating Leaflet.js for interactive map exploration, user management, and advanced search/filtering with Material-UI.',
    githubUrl: 'https://across-world.vercel.app/',
    tags: ['React', 'Leaflet.js', 'Node.js', 'MUI'],
    liveUrl: null,
  },
  {
    year: '2022',
    title: 'Lalpotu Collection – E-Commerce',
    description:
      'E-commerce platform for a clothing retailer with multiple branches across Maharashtra. Users can browse and add garments to cart with a clean responsive UI.',
    githubUrl: 'https://prajwallalpotu.github.io/Ecommerce_Website/index.html',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://prajwallalpotu.github.io/Ecommerce_Website/index.html',
  },
];

export const hackathonsData: HackathonItem[] = [
  {
    year: '2025',
    name: 'AlgoArena',
    result: '🥇 1st Place',
    description: 'Secured 1st place in a three-round coding competition. Final round involved pitching a unique idea with a strong USP.',
  },
  {
    year: '2024–2025',
    name: 'START-UP SURGE & Entrepreneurship Challenge',
    result: '🏆 Won Both Years',
    description: 'Presented ImpactConnect — a startup connecting volunteers and organisations. Secured investment from Shridhan Rokade, Founder & CEO of Expert Cloud Consulting.',
  },
  {
    year: '2023',
    name: 'Smart India Hackathon (SIH)',
    result: '🎖️ Finalist',
    description: 'Built an incentivized legal platform with a blog for lawyers, secure document vault, and integrated video call facilities.',
  },
];

export const socialLinks = [
  { name: 'LinkedIn', url: 'https://linkedin.com/in/prajwal-lalpotu', icon: 'linkedin' },
  { name: 'GitHub', url: 'https://github.com/Prajwallalpotu', icon: 'github' },
  { name: 'Instagram', url: 'https://www.instagram.com/prajwal_lalpotu_5933_?igsh=YzVkODRmOTdmMw==', icon: 'instagram' },
];

export const EMAIL_CONFIG = {
  serviceId: 'service_portfolio',
  templateId: 'template_contact',
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
  toEmail: 'prajwal.lalpotu@gmail.com',
};

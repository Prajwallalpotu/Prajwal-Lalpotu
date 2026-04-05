export interface EducationItem {
  year: string;
  degree: string;
  institution: string;
  result: string;
  resultLabel: string;
}

export interface SkillItem {
  name: string;
  percentage: number;
}

export interface CourseItem {
  year: string;
  name: string;
  duration: string;
}

export interface ProjectItem {
  year: string;
  title: string;
  description: string;
  githubUrl: string;
  tags: string[];
  liveUrl: string | null;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export type ThemeMode = 'light' | 'dark';

export type ResumeTab = 'education' | 'experience' | 'skills' | 'courses';

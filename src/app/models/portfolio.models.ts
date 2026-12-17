export interface Project {
  id: string;
  title: string;
  category: 'architecture' | 'agtech' | 'backend' | 'health' | 'education';
  summary: string;
  description: string;
  technologies: string[];
  featured?: boolean;
}
export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
}
export interface SkillGroup {
  title: string;
  description: string;
  technologies: string[];
}
export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  status?: string;
}

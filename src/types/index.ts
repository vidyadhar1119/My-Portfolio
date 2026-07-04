export interface NavLink {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
}

export interface SkillCategory {
  icon: string;
  title: string;
  skills: Skill[];
}

export interface TechIcon {
  name: string;
  iconClass: string;
}

export interface Project {
  id: string;
  category: 'game' | 'app' | 'fullstack';
  iconName: string;
  tags: string[];
  name: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  comingSoon?: boolean; 
}

export interface TimelineItem {
  date: string;
  iconName: string;
  title: string;
  description: string;
  badge?: string;
  isActive?: boolean;
}

export interface PersonalInfo {
  name: string;
  role: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
}
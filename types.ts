export interface Project {
  title: string;
  date: string;
  description: string;
  category: string;
  imageUrl: string;
}

export interface Skill {
  name: string;
  icon: JSX.Element;
  level: number;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

export interface Award {
  title: string;
  description: string;
}
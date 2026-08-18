export interface ProjectTechnology {
  name: string;
  icon: string;
}

export interface Project {
  id?: string;
  slug?: string;
  name: string;
  type: string;
  description: string;
  image: string;
  video: string;
  bannerImage?: string;
  date: string;
  technologies: ProjectTechnology[];
  longDescription?: string;
  keyFeatures?: string[];
  implementationHighlights?: string[];
  gallery?: string[];
  url?: string;
  githubUrl?: string;
}

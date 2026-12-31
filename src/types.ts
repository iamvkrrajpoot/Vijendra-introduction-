export type Language = 'hi' | 'en';

export type ProjectCategory = 'editing' | 'website';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  link?: string;
  imageDataUrl?: string;
  createdAt: string;
}

export interface EducationDetails {
  course: string;
  year: string;
  notes: string;
}

export interface ContactDetails {
  email: string;
  whatsapp: string;
}

export interface PortfolioData {
  photoDataUrl: string | null;
  education: EducationDetails;
  projects: ProjectItem[];
  contact: ContactDetails;
}

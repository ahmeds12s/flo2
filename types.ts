
export enum ProjectCategory {
  GRAPHIC_DESIGN = 'Graphic Design',
  VIDEO_EDITING = 'Video Editing',
  MARKETING = 'Marketing',
  FOOTBALL = 'Football',
  CLUBS = 'Clubs',
  TEACHERS = 'Teachers',
  COMPANIES = 'Companies'
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  socials: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
    github?: string;
  };
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

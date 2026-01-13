
import { Project, ProjectCategory, Testimonial, TeamMember } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Al Ahly SC Branding',
    category: ProjectCategory.FOOTBALL,
    description: 'Complete visual identity overhaul for the club of the century.',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'Corporate Identity - FLO',
    category: ProjectCategory.COMPANIES,
    description: 'Modern minimalist design for leading creative agencies.',
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'Championship Highlights',
    category: ProjectCategory.VIDEO_EDITING,
    description: 'High-energy video editing for major African tournaments.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    title: 'Educational Series',
    category: ProjectCategory.TEACHERS,
    description: 'Visual aids and social media management for educators.',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'John Doe',
    role: 'Marketing Director',
    content: 'FLO agency transformed our brand presence. Their creative approach to graphic design is unmatched in the industry.',
    avatar: 'https://i.pravatar.cc/150?u=john',
    rating: 5
  },
  {
    id: '2',
    name: 'Sarah Smith',
    role: 'Tech Startup Founder',
    content: 'The video editing services provided were top-notch. They captured the essence of our product perfectly.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5
  },
  {
    id: '3',
    name: 'Ahmed Hassan',
    role: 'Sports Agent',
    content: 'Exceptional work for our football club. The attention to detail and cultural relevance was impressive.',
    avatar: 'https://i.pravatar.cc/150?u=ahmed',
    rating: 5
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Ahmed Elkhayat',
    role: 'Founder & Full Stack Lead',
    avatar: 'https://i.pravatar.cc/150?u=ahmed_e',
    socials: {
      github: 'https://github.com/ahmeds12s',
      linkedin: '#'
    }
  },
  {
    id: '2',
    name: 'Yousef Abdelkader',
    role: 'Senior Graphic Designer',
    avatar: 'https://i.pravatar.cc/150?u=yousef',
    socials: {
      instagram: '#',
      facebook: '#'
    }
  }
];

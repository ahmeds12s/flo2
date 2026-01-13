
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20">
      <div className="aspect-video overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        />
      </div>
      <div className="p-6">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-400">{project.category}</span>
        <h3 className="mt-2 text-xl font-bold text-white">{project.title}</h3>
        <p className="mt-2 text-sm text-gray-400 line-clamp-2">{project.description}</p>
        <button className="mt-4 flex items-center space-x-2 text-sm font-bold text-white group/btn">
          <span>View Project</span>
          <i className="fa-solid fa-arrow-right transition-transform group-hover/btn:translate-x-1"></i>
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;

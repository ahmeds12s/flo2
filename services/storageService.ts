
import { Project, ProjectCategory } from '../types';
import { INITIAL_PROJECTS } from '../constants';

const DB_KEY = 'flo_agency_projects';

export const storageService = {
  // Get all projects from "DB"
  getProjects: (): Project[] => {
    const data = localStorage.getItem(DB_KEY);
    if (!data) {
      // Initialize with default data if empty
      localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_PROJECTS));
      return INITIAL_PROJECTS;
    }
    return JSON.parse(data);
  },

  // Add new project
  addProject: (project: Omit<Project, 'id'>): Project => {
    const projects = storageService.getProjects();
    const newProject = { ...project, id: Date.now().toString() };
    const updated = [...projects, newProject];
    localStorage.setItem(DB_KEY, JSON.stringify(updated));
    return newProject;
  },

  // Delete project
  deleteProject: (id: string): void => {
    const projects = storageService.getProjects();
    const updated = projects.filter(p => p.id !== id);
    localStorage.setItem(DB_KEY, JSON.stringify(updated));
  },

  // Reset to initial state
  resetDB: (): void => {
    localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_PROJECTS));
  }
};

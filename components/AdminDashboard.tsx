
import React, { useState } from 'react';
import { storageService } from '../services/storageService';
import { Project, ProjectCategory } from '../types';

interface AdminDashboardProps {
  onLogout: () => void;
  onDataChange: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, onDataChange }) => {
  const [showForm, setShowForm] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    category: ProjectCategory.GRAPHIC_DESIGN,
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80'
  });

  const projects = storageService.getProjects();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    storageService.addProject(newProject);
    setNewProject({
      title: '',
      category: ProjectCategory.GRAPHIC_DESIGN,
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80'
    });
    setShowForm(false);
    onDataChange();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Confirm deletion? This will reflect on the live site immediately.')) {
      storageService.deleteProject(id);
      onDataChange();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {/* Admin Nav */}
      <nav className="bg-gray-900 border-b border-white/10 px-8 py-4 flex justify-between items-center shadow-2xl">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-600 p-2 rounded-lg">
            <i className="fa-solid fa-gauge-high text-white"></i>
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tighter">FLO <span className="text-blue-500">CMS</span></h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Admin Backend v2.0</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-500 px-4 py-2 rounded-lg transition-all text-sm font-bold"
        >
          <i className="fa-solid fa-right-from-bracket mr-2"></i> Logout
        </button>
      </nav>

      <div className="flex-1 container mx-auto p-8 max-w-6xl">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm font-bold uppercase mb-2">Total Projects</p>
            <h3 className="text-4xl font-black text-white">{projects.length}</h3>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm font-bold uppercase mb-2">Categories</p>
            <h3 className="text-4xl font-black text-blue-500">{Object.keys(ProjectCategory).length}</h3>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm font-bold uppercase mb-2">System Status</p>
            <h3 className="text-4xl font-black text-green-500">LIVE</h3>
          </div>
        </div>

        {/* Action Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Project Management</h2>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center shadow-lg shadow-blue-600/20"
          >
            <i className={`fa-solid ${showForm ? 'fa-xmark' : 'fa-plus'} mr-2`}></i>
            {showForm ? 'Cancel' : 'New Project'}
          </button>
        </div>

        {/* Add Form */}
        {showForm && (
          <form onSubmit={handleAdd} className="bg-white/5 border border-blue-500/30 p-8 rounded-3xl mb-12 animate-in slide-in-from-top-4 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Project Title</label>
                <input 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all"
                  placeholder="e.g. Al Ahly SC Campaign"
                  value={newProject.title}
                  onChange={e => setNewProject({...newProject, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Category</label>
                <select 
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all cursor-pointer"
                  value={newProject.category}
                  onChange={e => setNewProject({...newProject, category: e.target.value as ProjectCategory})}
                >
                  {Object.values(ProjectCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Image URL</label>
                <input 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all"
                  placeholder="https://images.unsplash.com/..."
                  value={newProject.imageUrl}
                  onChange={e => setNewProject({...newProject, imageUrl: e.target.value})}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                <textarea 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all h-32"
                  placeholder="Tell us about the project details..."
                  value={newProject.description}
                  onChange={e => setNewProject({...newProject, description: e.target.value})}
                />
              </div>
            </div>
            <button type="submit" className="w-full mt-8 bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-600/10">
              Publish to Website
            </button>
          </form>
        )}

        {/* Project List */}
        <div className="grid grid-cols-1 gap-4">
          {projects.map(p => (
            <div key={p.id} className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center hover:bg-white/10 transition-all group">
              <img src={p.imageUrl} className="w-20 h-20 rounded-xl object-cover border border-white/10" />
              <div className="ml-6 flex-1">
                <div className="flex items-center space-x-3">
                  <h4 className="text-lg font-bold">{p.title}</h4>
                  <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full font-black uppercase">{p.category}</span>
                </div>
                <p className="text-gray-400 text-sm line-clamp-1 mt-1">{p.description}</p>
              </div>
              <button 
                onClick={() => handleDelete(p.id)}
                className="opacity-0 group-hover:opacity-100 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-3 rounded-xl transition-all ml-4"
              >
                <i className="fa-solid fa-trash-can"></i>
              </button>
            </div>
          ))}
          {projects.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-white/10 rounded-3xl">
              <p className="text-gray-500 italic">No projects in database. Start adding some!</p>
            </div>
          )}
        </div>
      </div>
      
      <footer className="p-8 border-t border-white/5 text-center text-gray-600 text-xs">
        <p>FLO CMS Admin Panel &bull; Dynamic Backend Simulation &bull; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default AdminDashboard;

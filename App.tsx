
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import AIChatAssistant from './components/AIChatAssistant';
import AdminDashboard from './components/AdminDashboard';
import { TESTIMONIALS, TEAM } from './constants';
import { ProjectCategory, Project } from './types';
import { storageService } from './services/storageService';

const App: React.FC = () => {
  const [view, setView] = useState<'user' | 'admin' | 'login'>('user');
  const [password, setPassword] = useState('');
  const [filter, setFilter] = useState<string>('All');
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setProjects(storageService.getProjects());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // الباسورد المطلوب
    if (password === 'ahmeds132') { 
      setView('admin');
      setPassword('');
    } else {
      alert('كلمة السر خطأ! الدخول للمسؤولين فقط.');
    }
  };

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter(p => p.category === filter);
  }, [filter, projects]);

  const categories = ['All', ...Object.values(ProjectCategory)];

  if (view === 'admin') {
    return <AdminDashboard onLogout={() => setView('user')} onDataChange={refreshData} />;
  }

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="bg-gray-900 p-10 rounded-3xl border border-white/10 w-full max-w-md shadow-2xl">
          <h2 className="text-3xl font-black text-white mb-2">Admin Portal</h2>
          <p className="text-gray-400 mb-8">ادخل كلمة السر لإدارة مشروعات الوكالة.</p>
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              autoFocus
              type="password"
              placeholder="••••••••"
              className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 text-white focus:border-blue-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex space-x-4">
              <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-blue-600/20">
                دخول
              </button>
              <button onClick={() => setView('user')} className="px-6 bg-white/5 text-gray-400 font-bold rounded-2xl hover:bg-white/10">
                إلغاء
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen selection:bg-blue-500 selection:text-white">
      <Navbar />
      
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-black/20 to-black/60 pointer-events-none"></div>
        <div className="z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-[0.3em] text-blue-400 mb-4">Welcome To</h2>
          <div className="mb-8">
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-2xl">
              FLO<span className="text-blue-500">.</span>
            </h1>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest text-white/90 mb-12">Marketing Agency</h2>
          <a href="#projects" className="group relative inline-flex items-center space-x-3 rounded-full border-2 border-white px-8 py-3 text-lg font-bold text-white transition-all hover:bg-white hover:text-black hover:scale-105 active:scale-95">
            <span>Explore Our Work</span>
            <i className="fa-solid fa-arrow-down animate-bounce transition-transform group-hover:translate-y-1"></i>
          </a>
        </div>
      </section>

      <section id="projects" className="bg-[#050c1b] py-24 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-8 md:space-y-0">
            <div>
              <h2 className="text-4xl md:text-5xl font-black uppercase text-white mb-4">The Portfolio</h2>
              <p className="text-gray-400 max-w-lg">Transforming visions into digital masterpieces through creative excellence.</p>
            </div>
            
            <div className="relative inline-block">
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="appearance-none bg-blue-600/20 border border-blue-500/30 text-white rounded-xl px-6 py-3 font-bold uppercase tracking-widest text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all hover:bg-blue-600/30 cursor-pointer min-w-[200px]"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-[#050c1b]">{cat}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                <i className="fa-solid fa-chevron-down text-blue-400 text-xs"></i>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-20 animate-in fade-in duration-500">
              <p className="text-gray-500 italic text-xl">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <section id="about" className="bg-[#050c1b] py-24 border-t border-white/5 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white mb-12">About Us</h2>
          <div className="max-w-3xl mx-auto space-y-8">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
              FLO is a creative powerhouse specializing in digital marketing and professional graphic design. 
              We build digital legacies. From high-impact sports branding to corporate storytelling.
            </p>
          </div>
        </div>
      </section>

      <section id="team" className="bg-[#050c1b] py-24 px-6">
        <div className="container mx-auto">
          <h2 className="text-center text-4xl md:text-5xl font-black uppercase text-white mb-20">The Visionaries</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {TEAM.map(member => (
              <div key={member.id} className="group flex flex-col items-center text-center space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <img src={member.avatar} alt={member.name} className="relative z-10 w-48 h-48 rounded-full border-4 border-white/10 group-hover:border-blue-500 transition-all duration-500 shadow-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-blue-400 font-bold uppercase tracking-widest text-xs">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black py-12 px-6 border-t border-white/5">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-6 md:space-y-0">
          <div>
            <p className="text-gray-500 font-medium">
              Copyright &copy; {new Date().getFullYear()} <span className="text-white font-black ml-1">FLO Creative</span>
            </p>
            <button 
              onClick={() => setView('login')}
              className="mt-2 text-[10px] text-gray-600 uppercase tracking-widest font-bold hover:text-blue-500 transition-colors"
            >
              <i className="fa-solid fa-lock mr-1"></i> Admin Portal
            </button>
          </div>
          <div className="flex space-x-6 text-gray-400 text-sm">
            <a href="https://github.com/ahmeds12s" target="_blank" className="hover:text-white transition-all"><i className="fa-brands fa-github mr-2"></i>Ahmed Elkhayat</a>
          </div>
        </div>
      </footer>
      
      <AIChatAssistant />
    </div>
  );
};

export default App;

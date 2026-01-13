
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/80 backdrop-blur-md py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-black tracking-tighter text-white">
          FLO<span className="text-blue-500">.</span>
        </a>
        <ul className="flex space-x-8 font-medium uppercase text-sm tracking-widest">
          <li>
            <a href="#" className="hover:text-blue-400 transition-colors">Home</a>
          </li>
          <li>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Work</a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          </li>
          <li>
            <a href="#team" className="hover:text-blue-400 transition-colors">Team</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

import React, { useState } from 'react';
import Navbar from './components/Navbar'; // <-- Import kiya
import Hero from './components/Hero';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import LetsTalk from './components/LetsTalk';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavigation = (page) => {
    if (page === currentPage || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo(0, 0);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className={`app-container ${isTransitioning ? 'page-blur' : ''}`}>

      {/* NAVBAR YAHAN HAI (Ye blur nahi hoga) */}
      <Navbar onNavigate={handleNavigation} currentPage={currentPage} />

      <div className={`transition-overlay ${isTransitioning ? 'active' : ''}`}></div>
      {currentPage === 'letstalk' && <LetsTalk onNavigate={handleNavigation} currentPage={currentPage} />}
      {/* Sirf ye pages blur honge */}
      <div className="page-content-wrapper">
        {currentPage === 'home' && <Hero />}
        {currentPage === 'services' && <Services />}
        {currentPage === 'skills' && <Skills />}
        {currentPage === 'work' && <Projects />}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
      </div>

    </div>
  );
}

export default App;
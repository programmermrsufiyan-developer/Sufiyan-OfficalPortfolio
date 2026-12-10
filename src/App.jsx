import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar'; // <-- Ye line missing thi
import Hero from './components/Hero';
import MobileHero from './components/MobileHero'; // <-- Mobile Hero ka import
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
  
  // Mobile detection logic
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
      
      {/* Global Navbar */}
      <Navbar onNavigate={handleNavigation} currentPage={currentPage} />

      <div className={`transition-overlay ${isTransitioning ? 'active' : ''}`}></div>

      <div className="page-content-wrapper">
        
        {/* Conditional Rendering for Desktop vs Mobile */}
        {currentPage === 'home' && (
          isMobile 
            ? <MobileHero onNavigate={handleNavigation} /> 
            : <Hero onNavigate={handleNavigation} currentPage={currentPage} />
        )}
        
        {currentPage === 'services' && <Services onNavigate={handleNavigation} />}
        {currentPage === 'skills' && <Skills onNavigate={handleNavigation} />}
        {currentPage === 'work' && <Projects onNavigate={handleNavigation} />}
        {currentPage === 'about' && <About onNavigate={handleNavigation} />}
        {currentPage === 'contact' && <Contact onNavigate={handleNavigation} />}
        {currentPage === 'letstalk' && <LetsTalk onNavigate={handleNavigation} />}
        
      </div>
    </div>
  );
}

export default App;
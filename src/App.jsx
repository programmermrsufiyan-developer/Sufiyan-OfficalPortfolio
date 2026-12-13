import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MobileHero from './components/MobileHero';
import Services from './components/Services';
import MobileServices from './components/MobileServices';
import Skills from './components/Skills';
import MobileSkills from './components/MobileSkills';
import Projects from './components/Projects';
import MobileProjects from './components/MobileProjects';
import About from './components/About';
import MobileAbout from './components/MobileAbout';
import Contact from './components/Contact';
import MobileContact from './components/MobileContact';
import LetsTalk from './components/LetsTalk';
import MobileLetsTalk from './components/MobileLetsTalk';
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
    <>
      {/* Smooth Scrolling CSS for Mobile */}
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
          
          /* Mobile ke sabhi wrappers par momentum scroll apply kiya */
          .mobile-hero-wrapper,
          .mobile-services-wrapper,
          .mobile-skills-wrapper,
          .mobile-projects-wrapper,
          .mobile-about-wrapper,
          .mobile-contact-wrapper,
          .mobile-letstalk-wrapper {
            scroll-behavior: smooth !important;
            -webkit-overflow-scrolling: touch !important;
          }
        `}
      </style>

      <div className={`app-container ${isTransitioning ? 'page-blur' : ''}`}>

        {/* Global Navbar */}
        <Navbar onNavigate={handleNavigation} currentPage={currentPage} />

        {/* Page Transition Overlay */}
        <div className={`transition-overlay ${isTransitioning ? 'active' : ''}`}></div>

        <div className="page-content-wrapper">

          {/* HOME PAGE */}
          {currentPage === 'home' && (
            isMobile
              ? <MobileHero onNavigate={handleNavigation} />
              : <Hero onNavigate={handleNavigation} currentPage={currentPage} />
          )}

          {/* SERVICES PAGE */}
          {currentPage === 'services' && (
            isMobile
              ? <MobileServices onNavigate={handleNavigation} />
              : <Services onNavigate={handleNavigation} />
          )}

          {/* SKILLS PAGE */}
          {currentPage === 'skills' && (
            isMobile
              ? <MobileSkills />
              : <Skills onNavigate={handleNavigation} />
          )}

          {/* WORK / PROJECTS PAGE */}
          {currentPage === 'work' && (
            isMobile
              ? <MobileProjects onNavigate={handleNavigation} />
              : <Projects onNavigate={handleNavigation} />
          )}

          {/* ABOUT PAGE */}
          {currentPage === 'about' && (
            isMobile
              ? <MobileAbout />
              : <About onNavigate={handleNavigation} />
          )}

          {/* CONTACT PAGE */}
          {currentPage === 'contact' && (
            isMobile
              ? <MobileContact />
              : <Contact onNavigate={handleNavigation} />
          )}

          {/* LET'S TALK PAGE */}
          {currentPage === 'letstalk' && (
            isMobile
              ? <MobileLetsTalk />
              : <LetsTalk onNavigate={handleNavigation} />
          )}

        </div>
      </div>
    </>
  );
}

export default App;
import React, { useState } from 'react';
import './Navbar.css';
import { FiArrowRight, FiMenu, FiX, FiHome, FiGrid, FiCode, FiBriefcase, FiUser, FiMail } from 'react-icons/fi';

const Navbar = ({ onNavigate, currentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', page: 'home', icon: <FiHome /> },
    { name: 'Services', page: 'services', icon: <FiGrid /> },
    { name: 'Skills', page: 'skills', icon: <FiCode /> },
    { name: 'Work', page: 'work', icon: <FiBriefcase /> },
    { name: 'About', page: 'about', icon: <FiUser /> },
    { name: 'Contact', page: 'contact', icon: <FiMail /> }
  ];

  const handleNav = (page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false); 
  };

  return (
    <nav className="global-nav">
      <div className="logo-container" onClick={() => handleNav('home')}>
        <h2 className="brand-text">SUFIYAN AWAN</h2>
      </div>

      <div className="nav-links desktop-menu">
        {navItems.map((item) => (
          <button 
            key={item.page}
            className={currentPage === item.page ? 'active' : ''} 
            onMouseEnter={() => onNavigate(item.page)} 
            onClick={() => onNavigate(item.page)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <button className="nav-btn pattern-btn desktop-btn" onClick={() => handleNav('letstalk')}>
        Let's Talk <FiArrowRight className="nav-icon" />
      </button>

      {/* Button par 'active' class add ki hai animation ke liye */}
      <button 
        className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Menu Box */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        {navItems.map((item, index) => (
          <button 
            key={item.page}
            className={`mobile-link ${currentPage === item.page ? 'active' : ''}`}
            onClick={() => handleNav(item.page)}
            /* Yahan Staggered Animation ka delay set kiya hai */
            style={{ transitionDelay: isMobileMenuOpen ? `${index * 0.05 + 0.1}s` : '0s' }}
          >
            <span className="mobile-icon">{item.icon}</span>
            {item.name}
          </button>
        ))}
        
        <div className="mobile-menu-divider"></div>
        
        <button 
          className="mobile-cta" 
          onClick={() => handleNav('letstalk')}
          /* Button ko sab se aakhir mein aana chahiye */
          style={{ transitionDelay: isMobileMenuOpen ? '0.4s' : '0s' }}
        >
          Let's Talk <FiArrowRight />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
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

      {/* Desktop Button - Sirf PC par dikhega */}
      <button className="nav-btn pattern-btn desktop-btn" onClick={() => handleNav('letstalk')}>
        Let's Talk <FiArrowRight className="nav-icon" />
      </button>

      {/* Mobile Hamburger - Sirf Phone par dikhega */}
      <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
        {isMobileMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Dropdown */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <button 
            key={item.page}
            className={`mobile-link ${currentPage === item.page ? 'active' : ''}`}
            onClick={() => handleNav(item.page)}
          >
            {item.icon} {item.name}
          </button>
        ))}
        <div className="mobile-menu-divider"></div>
        <button className="mobile-cta pattern-btn" onClick={() => handleNav('letstalk')}>
          Let's Talk <FiArrowRight />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
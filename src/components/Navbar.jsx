import React from 'react';
import './Navbar.css';
import { FiArrowRight } from 'react-icons/fi';

const Navbar = ({ onNavigate, currentPage }) => {
  const navItems = [
    { name: 'Home', page: 'home' },
    { name: 'Services', page: 'services' },
    { name: 'Skills', page: 'skills' },
    { name: 'Work', page: 'work' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' }
  ];

  return (
    <nav className="global-nav">
      <div className="logo anim-slide-down" style={{ animationDelay: '0.1s' }}>
        SUFIYAN AWAN
      </div>

      <div className="nav-links anim-slide-down" style={{ animationDelay: '0.2s' }}>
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

          <button 
            className="nav-btn pattern-btn anim-slide-down" 
            style={{ animationDelay: '0.3s' }}
            onClick={() => onNavigate('letstalk')} // <-- Ye line add karein
          >
            Let's Talk <FiArrowRight className="nav-icon" />
          </button>
    </nav>
  );
};

export default Navbar;
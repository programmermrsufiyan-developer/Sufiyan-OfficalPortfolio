import React, { useState, useEffect } from 'react';
import './MobileHero.css';
import profileImg from '../assets/profile.png'; 
import { FiArrowRight } from 'react-icons/fi';

const MobileHero = ({ onNavigate }) => {
  const paragraphs = [
    "Expertly bridging the gap between beautiful frontend design and robust backend architecture.",
    "Crafted with precision to create impactful and scalable digital experiences globally.",
    "Specializing in modern JavaScript frameworks, cloud deployment, and high-performance APIs."
  ];

  const [bioIndex, setBioIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBioIndex((prevIndex) => (prevIndex + 1) % paragraphs.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [paragraphs.length]);

  return (
    <div className="mobile-hero-wrapper">
      <div className="mobile-hero-content">
        
        {/* TEXT SECTION */}
        <div className="mobile-text-section">
          <h1 className="mobile-web-text">WEB</h1>
          <h1 className="mobile-dev-text">DEVELOPER</h1>
          
          <div className="mobile-bio-line"></div>
          
          <p className="mobile-bio-text" key={bioIndex}>
            {paragraphs[bioIndex]}
          </p>

          <button className="mobile-talk-btn" onClick={() => onNavigate('letstalk')}>
            Let's Talk <FiArrowRight />
          </button>
        </div>

        {/* IMAGE SECTION */}
        <div className="mobile-image-section">
          <img src={profileImg} alt="Sufiyan Awan" className="mobile-profile-img" />
        </div>

      </div>
    </div>
  );
};

export default MobileHero;
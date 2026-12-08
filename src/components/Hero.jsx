import React, { useState, useEffect } from 'react';
import './Hero.css';
import profileImg from '../assets/profile.png';
import { FiArrowRight } from 'react-icons/fi';

// Yahan currentPage prop add kiya hai
const Hero = ({ onNavigate, currentPage }) => {
  const paragraphs = [
    "Crafted with precision to create impactful and scalable digital experiences globally.",
    "Expertly bridging the gap between beautiful frontend design and robust backend architecture.",
    "Specializing in modern JavaScript frameworks, cloud deployment, and high-performance APIs.",
    "Transforming complex business requirements into seamless, user-centric web applications.",
    "Delivering production-ready code with a relentless focus on speed, security, and scalability."
  ];

  const [bioIndex, setBioIndex] = useState(0);
  const [isBlurring, setIsBlurring] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlurring(true);
      setTimeout(() => {
        setBioIndex((prevIndex) => (prevIndex + 1) % paragraphs.length);
        setIsBlurring(false);
      }, 600);
    }, 4500);
    return () => clearInterval(interval);
  }, [paragraphs.length]);

  return (
    <div className="hero-outer-wrapper">
      <section className="hero-card">


        {/* CENTER IMAGE */}
        <div className="hero-image-container anim-scale-up" style={{ animationDelay: '0.4s' }}>
          <div className="image-backdrop"></div>
          <img src={profileImg} alt="Sufiyan Awan" className="profile-img" />
        </div>

        {/* BOTTOM LEFT MASSIVE TEXT */}
        <div className="hero-massive-text anim-slide-up" style={{ animationDelay: '0.6s' }}>
          <h1 className="pattern-text">WEB</h1>
          <h1 className="outline-text">DEVELOPER</h1>
        </div>

        {/* BOTTOM RIGHT BIO TEXT */}
        <div className="hero-bio anim-slide-left" style={{ animationDelay: '0.8s' }}>
          <p className={`dynamic-bio-text ${isBlurring ? 'blur-active' : ''}`}>
            {paragraphs[bioIndex]}
          </p>
          <div className="bio-line"></div>
        </div>

      </section>
    </div>
  );
};

export default Hero;
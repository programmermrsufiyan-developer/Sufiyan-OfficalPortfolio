import React, { useState } from 'react';
import './About.css';
import { FiAward, FiBookOpen, FiCheckCircle, FiFileText, FiMaximize } from 'react-icons/fi';

// 1. Yahan Image Import Karein (Check karein file ka naam blue-pattern.jpg hi ho)
import bluePattern from '../assets/blue-pattern.jpg'; 

import cert1 from '../assets/certs/cert1.png';
import cert2 from '../assets/certs/cert2.png';
import cert3 from '../assets/certs/cert3.png';
import cert4 from '../assets/certs/cert4.png';
import cert5 from '../assets/certs/cert5.png';
import cert6 from '../assets/certs/cert6.png';
import cert7 from '../assets/certs/cert7.png';

const About = ({ onNavigate, currentPage }) => {
    const [hoveredCert, setHoveredCert] = useState(null);

    const certificates = [
        { img: cert1, title: "Graphic Design", issuer: "Click5" },
        { img: cert2, title: "SSC-I Marks", issuer: "BISE Larkano" },
        { img: cert3, title: "SSC-II Marks", issuer: "BISE Larkano" },
        { img: cert4, title: "Techwiz 7", issuer: "Aptech" },
        { img: cert5, title: "ACCP-AI Term 1", issuer: "Aptech" },
        { img: cert6, title: "ACCP-AI Term 2", issuer: "Aptech" },
        { img: cert7, title: "Vision 2026", issuer: "Aptech" },
    ];

    return (
        <div className="hero-outer-wrapper">
            <section className="hero-card">
                <div className="hero-bg-glow"></div>

                <div className="about-container">
                    
                    {/* 2. INLINE STYLE MAGIC - Yahan direct pattern apply kiya hai */}
                    <h2 
                        className="about-title anim-slide-up" 
                        style={{ 
                            animationDelay: '0.2s',
                            backgroundImage: `url(${bluePattern})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            color: 'transparent',
                            display: 'inline-block',
                            backgroundColor: 'transparent'
                        }}
                    >
                        MORE ABOUT ME.
                    </h2>

                    <div className="about-layout">
                        {/* LEFT COLUMN: BIO & EDUCATION */}
                        <div className="about-left">
                            <div className="bio-box anim-slide-right" style={{ animationDelay: '0.3s' }}>
                                <h3>PROFESSIONAL SUMMARY</h3>
                                <p>
                                    Junior full stack web developer and ACCP-AI student with hands-on project
                                    experience building responsive websites and web applications using React,
                                    JavaScript, PHP, and MySQL.
                                </p>
                            </div>

                            <div className="edu-box anim-slide-right" style={{ animationDelay: '0.4s' }}>
                                <div className="box-header">
                                    <FiBookOpen /> <h3>EDUCATION</h3>
                                </div>

                                <div className="timeline">
                                    <div className="timeline-item">
                                        <div className="t-dot"></div>
                                        <div className="t-content">
                                            <h4>Aptech Computer Education</h4>
                                            <p>ACCP-AI Career Program (3 years)</p>
                                            <span className="t-badge progress">In Progress</span>
                                        </div>
                                    </div>
                                    <div className="timeline-item">
                                        <div className="t-dot"></div>
                                        <div className="t-content">
                                            <h4>Govt Degree College Kandhkot</h4>
                                            <p>Intermediate (Pre-Engineering)</p>
                                            <span className="t-badge progress">In Progress</span>
                                        </div>
                                    </div>
                                    <div className="timeline-item">
                                        <div className="t-dot"></div>
                                        <div className="t-content">
                                            <h4>Govt High School Kandhkot</h4>
                                            <p>Secondary School Certificate (SSC-II)</p>
                                            <span className="t-badge completed"><FiCheckCircle /> Completed</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: CERTIFICATES GRID */}
                        <div className="about-right anim-slide-left" style={{ animationDelay: '0.5s' }}>
                            <div className="box-header">
                                <FiAward /> <h3>MY CERTIFICATES</h3>
                                <span className="hover-hint">(Hover to preview)</span>
                            </div>

                            <div className="cert-grid-layout">
                                {certificates.map((cert, index) => (
                                    <div
                                        className="cert-card-item"
                                        key={index}
                                        onMouseEnter={() => setHoveredCert(cert.img)}
                                        onMouseLeave={() => setHoveredCert(null)}
                                    >
                                        <div className="cert-icon-box">
                                            <FiFileText />
                                        </div>
                                        <div className="cert-info">
                                            <h4>{cert.title}</h4>
                                            <p>{cert.issuer}</p>
                                        </div>
                                        <FiMaximize className="cert-expand-icon" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* FLOATING CENTER PREVIEW */}
                <div className={`cert-preview-overlay ${hoveredCert ? 'active' : ''}`}>
                    {hoveredCert && (
                        <div className="cert-preview-image">
                            <img src={hoveredCert} alt="Certificate Preview" />
                        </div>
                    )}
                </div>

            </section>
        </div>
    );
};

export default About;
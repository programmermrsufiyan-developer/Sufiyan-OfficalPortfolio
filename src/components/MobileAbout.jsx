import React, { useState } from 'react';
import './MobileAbout.css';
import { FiAward, FiBookOpen, FiCheckCircle, FiFileText, FiMaximize, FiX } from 'react-icons/fi';

import cert1 from '../assets/certs/cert1.png';
import cert2 from '../assets/certs/cert2.png';
import cert3 from '../assets/certs/cert3.png';
import cert4 from '../assets/certs/cert4.png';
import cert5 from '../assets/certs/cert5.png';
import cert6 from '../assets/certs/cert6.png';
import cert7 from '../assets/certs/cert7.png';

const MobileAbout = () => {
    const [selectedCert, setSelectedCert] = useState(null);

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
        <div className="mobile-about-wrapper">
            {/* Background Waves */}
            <div className="mabg-wave-top"></div>
            <div className="mabg-wave-bottom"></div>

            <div className="mobile-about-content">

                {/* HEADER */}
                <div className="mab-header anim-slide-down">
                    <span className="mab-tagline">— ABOUT ME</span>
                    <h1 className="mab-title">
                        More About <span className="mab-title-outline">Me.</span>
                    </h1>
                </div>

                {/* 1. PROFESSIONAL SUMMARY */}
                <div className="mab-card summary-card anim-fade-up" style={{ animationDelay: '0.1s' }}>
                    <h3>PROFESSIONAL SUMMARY</h3>
                    <p>
                        Junior full stack web developer and ACCP-AI student with hands-on project
                        experience building responsive websites and web applications using React,
                        JavaScript, PHP, and MySQL. Focused on clear interfaces and maintainable code.
                    </p>
                </div>

                {/* 2. EDUCATION TIMELINE */}
                <div className="mab-card education-card anim-fade-up" style={{ animationDelay: '0.2s' }}>
                    <div className="mab-card-header">
                        <FiBookOpen /> <h3>EDUCATION</h3>
                    </div>

                    <div className="mab-timeline">
                        <div className="mab-timeline-item anim-fade-left" style={{ animationDelay: '0.3s' }}>
                            <div className="mab-t-dot"></div>
                            <div className="mab-t-content">
                                <h4>Aptech Computer Education</h4>
                                <p>ACCP-AI Career Program (3 years)</p>
                                <span className="mab-badge progress">In Progress</span>
                            </div>
                        </div>
                        <div className="mab-timeline-item anim-fade-left" style={{ animationDelay: '0.4s' }}>
                            <div className="mab-t-dot"></div>
                            <div className="mab-t-content">
                                <h4>Govt Degree College Kandhkot</h4>
                                <p>Intermediate (Pre-Engineering)</p>
                                <span className="mab-badge progress">In Progress</span>
                            </div>
                        </div>
                        <div className="mab-timeline-item anim-fade-left" style={{ animationDelay: '0.5s' }}>
                            <div className="mab-t-dot"></div>
                            <div className="mab-t-content">
                                <h4>Govt High School Kandhkot</h4>
                                <p>Secondary School Certificate (SSC-II)</p>
                                <span className="mab-badge completed"><FiCheckCircle /> Completed</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. CERTIFICATES LIST */}
                <div className="mab-card certificates-card anim-fade-up" style={{ animationDelay: '0.6s' }}>
                    <div className="mab-card-header">
                        <FiAward /> <h3>MY CERTIFICATES</h3>
                    </div>

                    <div className="mab-cert-list">
                        {certificates.map((cert, index) => (
                            <div
                                key={index}
                                className="mab-cert-item anim-fade-right"
                                style={{ animationDelay: `${0.7 + (index * 0.05)}s` }}
                                onClick={() => setSelectedCert(cert.img)}
                            >
                                <div className="mab-cert-icon">
                                    <FiFileText />
                                </div>
                                <div className="mab-cert-info">
                                    <h4>{cert.title}</h4>
                                    <p>{cert.issuer}</p>
                                </div>
                                <FiMaximize className="mab-expand-icon" />
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* FULL SCREEN PREVIEW MODAL */}
            {selectedCert && (
                <div className="mab-modal-overlay" onClick={() => setSelectedCert(null)}>
                    <button className="mab-modal-close"><FiX /></button>
                    <img src={selectedCert} alt="Certificate Preview" className="mab-modal-img" />
                </div>
            )}

            <div className="mobile-footer">
                Designed & Built by <strong>Muhammed Sufiyan Awan</strong>
            </div>

        </div>

    );
};

export default MobileAbout;
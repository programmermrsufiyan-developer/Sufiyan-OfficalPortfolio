import React, { useState } from 'react';
import './Projects.css';
import { FiArrowRight, FiExternalLink, FiFolder } from 'react-icons/fi';

// 1. Saari images import karein (Apne path check kar lein)
import imgPixdox from '../assets/projects/pixdox.png';
import imgFanHub from '../assets/projects/fan-hub.png';
import imgCVentri from '../assets/projects/c-ventri-x.png';
import imgCourier from '../assets/projects/courier.png';
import imgAithoria from '../assets/projects/aithoria.png';
import imgMountaineering from '../assets/projects/mountaineering.png';
import imgPetCare from '../assets/projects/pet-care.png';
import imgGlassCalc from '../assets/projects/glass-calc.png';

// Yahan currentPage prop add kiya hai
const Projects = ({ onNavigate, currentPage }) => {
  const projectsData = [
    {
      title: "Pixdox",
      category: "Web Application",
      url: "https://pixdox.pages.dev/",
      desc: "A modern platform for image management and sharing.",
      image: imgPixdox
    },
    {
      title: "Fan Hub",
      category: "Community Platform",
      url: "https://fan-hub-frontend-rouge.vercel.app/",
      desc: "An interactive hub for fans to connect and engage.",
      image: imgFanHub
    },
    {
      title: "C-Ventri-X",
      category: "Dashboard / SaaS",
      url: "https://c-ventri-x-frontend.vercel.app/",
      desc: "A comprehensive event and venue management system.",
      image: imgCVentri
    },
    {
      title: "Courier Management",
      category: "Logistics System",
      url: "https://couriermanagement.freedev.app/",
      desc: "End-to-end courier tracking and management solution.",
      image: imgCourier
    },
    {
      title: "Aithoria",
      category: "Tech / AI Platform",
      url: "https://aithoria.netlify.app/",
      desc: "A futuristic web experience showcasing AI capabilities.",
      image: imgAithoria
    },
    {
      title: "Mountaineering IO",
      category: "Informational",
      url: "https://mountaineering-io.netlify.app/",
      desc: "A visually stunning website dedicated to mountain climbing.",
      image: imgMountaineering
    },
    {
      title: "Pet Care IO",
      category: "Service Platform",
      url: "https://pet-care-io.netlify.app/",
      desc: "A user-friendly platform for pet care services.",
      image: imgPetCare
    },
    {
      title: "Glass Calculator",
      category: "Web Utility",
      url: "https://glasscalculatorapp.netlify.app/",
      desc: "A sleek, glassmorphism-styled calculator app.",
      image: imgGlassCalc
    }
  ];

  const [activeProject, setActiveProject] = useState(0);

  return (
    <div className="hero-outer-wrapper">
      <section className="hero-card">

        <div className="hero-bg-glow"></div>


        {/* MAIN WORK LAYOUT */}
        <div className="work-container">

          {/* LEFT SIDE: Project List */}
          <div className="work-list-panel anim-slide-right" style={{ animationDelay: '0.4s' }}>

            <h1 className="work-title pattern-text">SELECTED WORKS.</h1>

            <div className="project-list">
              {projectsData.map((project, index) => (
                <div
                  key={index}
                  className={`project-list-item ${activeProject === index ? 'active' : ''}`}
                  onMouseEnter={() => setActiveProject(index)}
                  onClick={() => setActiveProject(index)}
                >
                  <span className="p-index">0{index + 1}</span>
                  <div className="p-info">
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                  <FiArrowRight className="p-arrow" />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: Browser Mockup Display */}
          <div className="work-display-panel anim-slide-left" style={{ animationDelay: '0.5s' }}>

            <div className="browser-mockup" key={activeProject}>
              {/* Browser Header */}
              <div className="browser-header">
                <div className="b-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="b-url">
                  {projectsData[activeProject].url.replace('https://', '').replace('/', '')}
                </div>
                <div className="b-icon"><FiFolder /></div>
              </div>

              {/* Browser Content (Ab ye clickable link hai) */}
              <a
                href={projectsData[activeProject].url}
                target="_blank"
                rel="noopener noreferrer"
                className="browser-body"
              >
                <img
                  src={projectsData[activeProject].image}
                  alt={projectsData[activeProject].title}
                  className="project-screenshot"
                />

                {/* Hover Overlay */}
                <div className="image-overlay">
                  <div className="overlay-content">
                    <h3>{projectsData[activeProject].title}</h3>
                    <p>{projectsData[activeProject].desc}</p>
                    <span className="visit-btn">
                      Visit Live Site <FiExternalLink />
                    </span>
                  </div>
                </div>
              </a>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
};

export default Projects;
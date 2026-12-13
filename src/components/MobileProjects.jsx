import React from 'react';
import './MobileProjects.css';
import { FiExternalLink, FiFolder } from 'react-icons/fi';

// Images (Apne path check kar lein)
import imgPixdox from '../assets/projects/pixdox.png';
import imgFanHub from '../assets/projects/fan-hub.png';
import imgCVentri from '../assets/projects/c-ventri-x.png';
import imgCourier from '../assets/projects/courier.png';
import imgAithoria from '../assets/projects/aithoria.png';
import imgMountaineering from '../assets/projects/mountaineering.png';
import imgPetCare from '../assets/projects/pet-care.png';
import imgGlassCalc from '../assets/projects/glass-calc.png';

const MobileProjects = ({ onNavigate }) => {
  const projectsData = [
    { title: "Pixdox", category: "Web Application", url: "https://pixdox.pages.dev/", image: imgPixdox },
    { title: "Fan Hub", category: "Community Platform", url: "https://fan-hub-frontend-rouge.vercel.app/", image: imgFanHub },
    { title: "C-Ventri-X", category: "Dashboard / SaaS", url: "https://c-ventri-x-frontend.vercel.app/", image: imgCVentri },
    { title: "Courier Management", category: "Logistics System", url: "https://couriermanagement.freedev.app/", image: imgCourier },
    { title: "Aithoria", category: "Tech / AI Platform", url: "https://aithoria.netlify.app/", image: imgAithoria },
    { title: "Mountaineering IO", category: "Informational", url: "https://mountaineering-io.netlify.app/", image: imgMountaineering },
    { title: "Pet Care IO", category: "Service Platform", url: "https://pet-care-io.netlify.app/", image: imgPetCare },
    { title: "Glass Calculator", category: "Web Utility", url: "https://glasscalculatorapp.netlify.app/", image: imgGlassCalc }
  ];

  return (
    <div className="mobile-projects-wrapper">
      <div className="mp-bg-wave"></div>

      <div className="mobile-projects-content">

        {/* HEADER */}
        <div className="mp-header">
          <span className="mp-tagline">— PORTFOLIO</span>
          <h1 className="mp-title">
            Selected <span className="mp-title-outline">Works.</span>
          </h1>
          <p className="mp-subtitle">
            A collection of my recent digital products and experiments.
          </p>
        </div>

        {/* PROJECTS LIST (Card Style) */}
        <div className="mp-projects-list">
          {projectsData.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="mp-project-card"
              style={{ animationDelay: `${index * 0.1}s` }} // Staggered entry
            >
              {/* Browser Header */}
              <div className="mp-browser-header">
                <div className="mp-b-dots"><span></span><span></span><span></span></div>
                <div className="mp-b-url">{project.url.replace('https://', '')}</div>
                <FiFolder className="mp-b-icon" />
              </div>

              {/* Browser Body (Image & Info) */}
              <div className="mp-browser-body">
                <img src={project.image} alt={project.title} />

                {/* Overlay with Text & Button */}
                <div className="mp-card-overlay">
                  <div className="mp-card-text">
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                  <div className="mp-visit-btn">
                    Visit <FiExternalLink />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
      <div className="mobile-footer">
        Designed & Built by <strong>Muhammed Sufiyan Awan</strong>
      </div>
    </div>
  );
};

export default MobileProjects;
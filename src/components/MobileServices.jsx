import React, { useState } from 'react';
import './MobileServices.css';
import { FiChevronDown, FiArrowRight } from 'react-icons/fi';

const MobileServices = ({ onNavigate }) => {
  // Desktop wala exact data yahan copy kiya hai
  const servicesData = [
    {
      id: "01",
      title: "Web Development",
      items: ["Custom Website Development", "Responsive Website Design", "Frontend Development", "Landing Page Development", "Website Redesign"]
    },
    {
      id: "02",
      title: "MERN Stack Development",
      items: ["MongoDB Database Integration", "Express.js Backend APIs", "React.js Frontend Development", "Node.js Server Architecture", "Full Stack Web Applications"]
    },
    {
      id: "03",
      title: "Backend Development",
      items: ["ASP.NET Core Development", "C# Application Development", "Laravel Development", "PHP Backend Development", "REST API Development"]
    },
    {
      id: "04",
      title: "Database Management",
      items: ["MySQL Database Design", "SQL Server Management", "Database Integration", "CRUD Operations", "Database Optimization"]
    },
    {
      id: "05",
      title: "WordPress Development",
      items: ["WordPress Website Creation", "Business Websites", "Portfolio Websites", "WordPress Customization", "Website Maintenance"]
    },
    {
      id: "06",
      title: "Development & Version Control",
      items: ["Git Version Control", "GitHub Repository Management", "Code Management", "Project Collaboration", "Development Workflow"]
    }
  ];

  // Default state: Pehli category khuli hui hogi
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="mobile-services-wrapper">
      <div className="mobile-services-content">

        {/* HEADER SECTION */}
        <div className="ms-header">
          <span className="ms-tagline">— OUR SERVICES</span>
          <h1 className="ms-title">
            Premium Services <br />
            <span className="ms-title-gradient">for Your Business</span>
          </h1>
          <p className="ms-subtitle">
            We offer modern and scalable solutions to bring your ideas to life with clean code and stunning design.
          </p>
        </div>

        {/* ACCORDION LIST */}
        <div className="ms-accordion-list">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className={`ms-accordion-item ${activeIndex === index ? 'active' : ''}`}
            >
              {/* Accordion Header (Clickable) */}
              <div
                className="ms-accordion-header"
                onClick={() => toggleAccordion(index)}
              >
                <span className="ms-acc-num">{service.id}</span>
                <span className="ms-acc-title">{service.title}</span>
                <FiChevronDown className="ms-acc-icon" />
              </div>

              {/* Accordion Body (Smoothly opens) */}
              <div className="ms-accordion-body">
                <div className="ms-acc-inner">
                  <ul className="ms-features-list">
                    {service.items.map((item, i) => (
                      <li key={i}>
                        <span className="ms-dash">—</span> {item}
                      </li>
                    ))}
                  </ul>
                  <button className="ms-acc-btn" onClick={() => onNavigate('letstalk')}>
                    Get Started <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
      <div className="mobile-footer">
        Designed & Built by <strong>Muhammed Sufiyan Awan</strong>
      </div>
    </div>
  );
};

export default MobileServices;
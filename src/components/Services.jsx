import React, { useState } from 'react';
import './Services.css';
import { FiArrowRight, FiChevronRight } from 'react-icons/fi';

// Yahan currentPage prop add kiya hai
const Services = ({ onNavigate, currentPage }) => {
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

  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="hero-outer-wrapper">
      <section className="hero-card">

        {/* Pure Cyan/Blue Glow */}
        <div className="hero-bg-glow slow-breathe"></div>


        {/* MAIN SPLIT LAYOUT */}
        <div className="services-split-container">

          {/* LEFT SIDE: Minimal Categories */}
          <div className="services-left-panel anim-slide-right" style={{ animationDelay: '0.4s' }}>
            <h2 className="panel-title pattern-text">MY EXPERTISE.</h2>

            <div className="category-list">
              {servicesData.map((category, index) => (
                <div
                  key={index}
                  className={`category-item ${activeCategory === index ? 'active' : ''}`}
                  onMouseEnter={() => setActiveCategory(index)}
                  onClick={() => setActiveCategory(index)}
                >
                  <span className="cat-number">{category.id}</span>
                  <span className="cat-title">{category.title}</span>
                  <FiChevronRight className="cat-arrow" />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: Details Display */}
          <div className="services-right-panel anim-slide-left" style={{ animationDelay: '0.5s' }}>

            {/* Giant Background Number */}
            <div className="giant-bg-number">
              {servicesData[activeCategory].id}
            </div>

            <div className="services-card" key={activeCategory}>

              {/* Sleek Header */}
              <div className="details-header">
                <span className="details-label">SERVICES INCLUDED</span>
                <h3 className="details-title pattern-text">{servicesData[activeCategory].title}</h3>
              </div>

              {/* Clean List */}
              <div className="details-list">
                {servicesData[activeCategory].items.map((item, i) => (
                  <div
                    className="detail-item slow-reveal"
                    key={i}
                    style={{ animationDelay: `${0.1 + (i * 0.08)}s` }}
                  >
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

      </section>
    </div>
  );
};

export default Services;
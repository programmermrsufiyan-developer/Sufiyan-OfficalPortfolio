import React, { useState } from 'react';
import './Skills.css';
import { FiArrowRight } from 'react-icons/fi';
import {
  SiHtml5, SiJavascript, SiReact, SiBootstrap,
  SiNodedotjs, SiPhp, SiLaravel, SiSharp, SiDotnet,
  SiMongodb, SiMysql, SiGit, SiGithub
} from 'react-icons/si';
import { FaCss3Alt, FaDatabase, FaCode } from 'react-icons/fa';

// Yahan currentPage prop add kiya hai
const Skills = ({ onNavigate, currentPage }) => {
  const [activeTab, setActiveTab] = useState("Frontend");

  const skillCategories = {
    "Frontend": [
      { name: "HTML5", icon: <SiHtml5 />, color: "#E34F26", desc: "Semantic markup for modern web structure." },
      { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6", desc: "Advanced styling, animations & layouts." },
      { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E", desc: "Dynamic logic and interactive web features." },
      { name: "React.js", icon: <SiReact />, color: "#61DAFB", desc: "Component-based UI library for SPAs." },
      { name: "Bootstrap", icon: <SiBootstrap />, color: "#7952B3", desc: "Responsive front-end framework for rapid UI." },
    ],
    "Backend": [
      { name: "Node.js", icon: <SiNodedotjs />, color: "#339933", desc: "Scalable server-side JavaScript runtime." },
      { name: "PHP", icon: <SiPhp />, color: "#777BB4", desc: "Server-side scripting for dynamic websites." },
      { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20", desc: "Elegant PHP MVC framework for web apps." },
      { name: "C#", icon: <SiSharp />, color: "#239120", desc: "Modern, object-oriented programming language." },
      { name: "ASP.NET", icon: <SiDotnet />, color: "#512BD4", desc: "Robust framework for enterprise web APIs." },
    ],
    "Databases": [
      { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", desc: "NoSQL document database for flexible data." },
      { name: "MySQL", icon: <SiMysql />, color: "#4479A1", desc: "Relational database for structured data." },
      { name: "SQL Server", icon: <FaDatabase />, color: "#CC292B", desc: "Enterprise-grade relational database." },
    ],
    "Tools": [
      { name: "Git", icon: <SiGit />, color: "#F05032", desc: "Distributed version control system." },
      { name: "GitHub", icon: <SiGithub />, color: "#001F3F", desc: "Code hosting and collaboration platform." },
      { name: "VS Code", icon: <FaCode />, color: "#007ACC", desc: "Powerful lightweight code editor." },
    ]
  };

  return (
    <div className="hero-outer-wrapper">
      <section className="hero-card">

        <div className="hero-bg-glow"></div>

       
        {/* EPIC SKILLS LAYOUT */}
        <div className="epic-skills-container">

          {/* Giant Background Text */}
          <div className="giant-bg-text" key={`bg-${activeTab}`}>
            {activeTab}
          </div>

          {/* Top Centered Tabs */}
          <div className="skills-tabs anim-slide-up" style={{ animationDelay: '0.4s' }}>
            {Object.keys(skillCategories).map((tab) => (
              <button
                key={tab}
                className={`skill-tab ${activeTab === tab ? 'active' : ''}`}
                onMouseEnter={() => setActiveTab(tab)}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Floating Skills Grid */}
          <div className="skills-grid-wrapper">
            <div className="epic-skills-grid" key={activeTab}>
              {skillCategories[activeTab].map((skill, index) => (
                <div
                  className="epic-skill-card"
                  key={skill.name}
                  style={{
                    '--tech-color': skill.color,
                    animationDelay: `${index * 0.08}s`
                  }}
                >
                  <div className="icon-box">
                    {skill.icon}
                  </div>
                  <span className="skill-title">{skill.name}</span>

                  {/* HOVER TOOLTIP CARD */}
                  <div className="skill-tooltip">
                    <div className="tooltip-icon" style={{ color: skill.color }}>
                      {skill.icon}
                    </div>
                    <div className="tooltip-content">
                      <h4>{skill.name}</h4>
                      <p>{skill.desc}</p>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </section>
    </div>
  );
};

export default Skills;
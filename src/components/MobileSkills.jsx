import React, { useState } from 'react';
import './MobileSkills.css';
import { FiCode, FiAward, FiZap, FiHeart, FiCheckCircle } from 'react-icons/fi';
import { FaDatabase, FaGithub, FaCode, FaCss3Alt } from 'react-icons/fa';
import {
  SiHtml5, SiJavascript, SiReact, SiBootstrap,
  SiNodedotjs, SiPhp, SiLaravel, SiSharp, SiDotnet,
  SiMongodb, SiMysql,
  SiGit
} from 'react-icons/si';

const MobileSkills = () => {
  const [activeTab, setActiveTab] = useState("Frontend");

  const skillsData = {
    "Frontend": [
      { name: "HTML5", icon: <SiHtml5 color="#E34F26" /> },
      { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> },
      { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
      { name: "React.js", icon: <SiReact color="#61DAFB" /> },
      { name: "Bootstrap", icon: <SiBootstrap color="#7952B3" /> },
    ],
    "Backend": [
      { name: "Node.js", icon: <SiNodedotjs color="#339933" /> },
      { name: "PHP", icon: <SiPhp color="#777BB4" /> },
      { name: "Laravel", icon: <SiLaravel color="#FF2D20" /> },
      { name: "C#", icon: <SiSharp color="#239120" /> },
      { name: "ASP.NET", icon: <SiDotnet color="#512BD4" /> },
    ],
    "Databases": [
      { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
      { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
      { name: "SQL Server", icon: <FaDatabase color="#CC292B" /> },
    ],
    "Tools": [
      { name: "Git", icon: <SiGit color="#F05032" /> },
      { name: "GitHub", icon: <FaGithub color="#181717" /> },
      { name: "VS Code", icon: <FaCode color="#007ACC" /> },
    ]
  };

  const featureData = {
    "Frontend": {
      tag: "FRONTEND DEVELOPMENT",
      heading: "Building Beautiful and Interactive UIs",
      desc: "I specialize in creating modern, responsive and user-friendly interfaces using the latest frontend technologies.",
      points: ["React.js & Next.js", "Tailwind CSS", "Modern JavaScript"]
    },
    "Backend": {
      tag: "BACKEND DEVELOPMENT",
      heading: "Powerful & Scalable Server Logic",
      desc: "Building robust APIs, handling authentication, and ensuring seamless data flow between the client and database.",
      points: ["Node.js & Express", "RESTful APIs", "Authentication"]
    },
    "Databases": {
      tag: "DATABASE MANAGEMENT",
      heading: "Structured & Secure Data",
      desc: "Designing efficient database schemas and writing optimized queries for fast data retrieval.",
      points: ["NoSQL (MongoDB)", "SQL (MySQL, Server)", "Data Modeling"]
    },
    "Tools": {
      tag: "DEVELOPMENT TOOLS",
      heading: "Efficient Workflow & Version Control",
      desc: "Using industry-standard tools to manage code, collaborate with teams, and deploy projects smoothly.",
      points: ["Git & GitHub", "CI/CD Pipelines", "Agile Workflow"]
    }
  };

  // Laptop ke screen mein dikhne wala code
  const codeSnippets = {
    "Frontend": `const App = () => {\n  return (\n    <div className="flex">\n      <h1>Hello World</h1>\n    </div>\n  );\n};`,
    "Backend": `app.get('/api/users', async (req, res) => {\n  const users = await User.find();\n  res.status(200).json(users);\n});`,
    "Databases": `SELECT id, name, email \nFROM users \nWHERE status = 'active'\nORDER BY created_at DESC;`,
    "Tools": `$ git add .\n$ git commit -m "feat: updated UI"\n$ git push origin main`
  };

  return (
    <div className="mobile-skills-wrapper">

      <div className="bg-wave-top"></div>
      <div className="bg-wave-bottom"></div>

      <div className="mobile-skills-content">

        {/* HEADER */}
        <div className="msk-header anim-slide-down">
          <span className="msk-tagline">— MY SKILLS</span>
          <h1 className="msk-title">
            Technical Skills <br />
            <span className="msk-title-gradient">& Expertise</span>
          </h1>
          <p className="msk-subtitle">
            A collection of technologies and tools I work with to build modern, scalable and efficient web solutions.
          </p>
        </div>

        {/* TABS */}
        <div className="msk-tabs-container anim-fade-in">
          {Object.keys(skillsData).map((tab) => (
            <button
              key={tab}
              className={`msk-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* SKILLS GRID WITH WATERMARK */}
        <div className="msk-grid-container">
          <div className="msk-watermark" key={`watermark-${activeTab}`}>
            {activeTab}
          </div>

          <div className="msk-grid" key={`grid-${activeTab}`}>
            {skillsData[activeTab].map((skill, index) => (
              <div
                className="msk-skill-card"
                key={index}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="msk-icon">{skill.icon}</div>
                <span className="msk-skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURE CARD */}
        <div className="msk-feature-card anim-slide-up" key={`feature-${activeTab}`}>
          <div className="msk-illustration">
            <div className="msk-glow-ring anim-pulse"></div>

            {/* LAPTOP MOCKUP */}
            <div className="msk-laptop anim-float">
              <div className="msk-screen">
                {/* Code Snippet added here */}
                <div className="msk-code-text">
                  <pre>{codeSnippets[activeTab]}</pre>
                </div>
              </div>
              <div className="msk-base"></div>
            </div>

            <div className="msk-floating-icon icon-code anim-float-delayed"><FiCode /></div>
            <div className="msk-floating-icon icon-gear anim-float-delayed-2">⚙️</div>
          </div>

          <div className="msk-feature-text">
            <span className="msk-feature-tag">{featureData[activeTab].tag}</span>
            <h2 className="msk-feature-heading">{featureData[activeTab].heading}</h2>
            <p className="msk-feature-desc">{featureData[activeTab].desc}</p>
            <ul className="msk-feature-list">
              {featureData[activeTab].points.map((point, i) => (
                <li key={i}><FiCheckCircle className="msk-check" /> {point}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* STATS ROW */}
        <div className="msk-stats-row anim-fade-in">
          <div className="msk-stat">
            <FiCode className="msk-stat-icon" />
            <strong>5+</strong>
            <span>Technologies</span>
          </div>
          <div className="msk-stat">
            <FiAward className="msk-stat-icon" />
            <strong>100%</strong>
            <span>Dedication</span>
          </div>
          <div className="msk-stat">
            <FiZap className="msk-stat-icon" />
            <strong>Fast</strong>
            <span>Performance</span>
          </div>
          <div className="msk-stat">
            <FiHeart className="msk-stat-icon" />
            <strong>Passion</strong>
            <span>for Coding</span>
          </div>
        </div>

      </div>
      <div className="mobile-footer">
        Designed & Built by <strong>Muhammed Sufiyan Awan</strong>
      </div>
    </div>
  );
};

export default MobileSkills;
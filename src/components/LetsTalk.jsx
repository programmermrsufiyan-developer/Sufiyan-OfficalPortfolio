import React, { useState } from 'react';
import './LetsTalk.css';
import { FiSend, FiCheckCircle, FiClock, FiCode, FiLayout, FiServer, FiSmartphone } from 'react-icons/fi';
import bluePattern from '../assets/blue-pattern.jpg';

const LetsTalk = ({ onNavigate, currentPage }) => {
  const [selectedType, setSelectedType] = useState('Web Development');
  const [formData, setFormData] = useState({ name: '', email: '', budget: '', message: '' });

  const projectTypes = [
    { id: 'web', label: 'Web Development', icon: <FiCode /> },
    { id: 'design', label: 'UI/UX Design', icon: <FiLayout /> },
    { id: 'mern', label: 'MERN Stack', icon: <FiServer /> },
    { id: 'app', label: 'Mobile App', icon: <FiSmartphone /> }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Project type ko bhi formData ke sath bhejein
    const briefData = { ...formData, projectType: selectedType };

    try {
      const response = await fetch('/api/letstalk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(briefData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Project Brief Sent Successfully! I will contact you soon.");
        setFormData({ name: '', email: '', budget: '', message: '' }); // Form clear karein
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server se connect nahi ho paya!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="hero-outer-wrapper">
      <section className="hero-card">
        <div className="hero-bg-glow"></div>

        <div className="talk-container">

          {/* LEFT SIDE */}
          <div className="talk-left anim-slide-right" style={{ animationDelay: '0.3s' }}>
            <h1
              className="talk-title"
              style={{
                backgroundImage: `url(${bluePattern})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                display: 'inline-block'
              }}
            >
              LET'S WORK <br /> TOGETHER.
            </h1>

            <p className="talk-subtitle">
              Got a project in mind? Select a service and fill out the quick brief below. I'll get back to you within 24 hours.
            </p>

            {/* Interactive Project Type Selection */}
            <div className="project-types-grid">
              {projectTypes.map((type) => (
                <div
                  key={type.id}
                  className={`type-card ${selectedType === type.label ? 'active' : ''}`}
                  onClick={() => setSelectedType(type.label)}
                >
                  <div className="type-icon">{type.icon}</div>
                  <span>{type.label}</span>
                  {selectedType === type.label && <FiCheckCircle className="check-icon" />}
                </div>
              ))}
            </div>

            <div className="talk-badges">
              <div className="badge"><FiClock /> Replies within 24h</div>
              <div className="badge"><FiCheckCircle /> Available for Q1 2026</div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="talk-right anim-slide-left" style={{ animationDelay: '0.4s' }}>
            <div className="talk-form-card">
              <div className="form-header">
                <h3>PROJECT BRIEF</h3>
                <p>Tell me a bit about what you need.</p>
              </div>

              <form onSubmit={handleSubmit} className="talk-form">
                <div className="input-row">
                  <div className="input-group">
                    <label>Your Name</label>
                    <input type="text" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="input-group">
                    <label>Your Email</label>
                    <input type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>

                <div className="input-group">
                  <label>Project Budget</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} required>
                    <option value="" disabled>Select a budget range</option>
                    <option value="<500">Less than $500</option>
                    <option value="500-1000">$500 - $1,000</option>
                    <option value="1000-5000">$1,000 - $5,000</option>
                    <option value=">5000">$5,000+</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Project Details</label>
                  <textarea
                    name="message"
                    placeholder={`I need help with ${selectedType.toLowerCase()}...`}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="talk-submit-btn">
                  Send Request <FiSend />
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default LetsTalk;
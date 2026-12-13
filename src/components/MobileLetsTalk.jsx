import React, { useState } from 'react';
import './MobileLetsTalk.css';
import { FiCode, FiLayout, FiServer, FiSmartphone, FiClock, FiCheckCircle, FiSend } from 'react-icons/fi';

const MobileLetsTalk = () => {
  const [selectedType, setSelectedType] = useState('Web Development');
  const [formData, setFormData] = useState({ name: '', email: '', budget: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

    const briefData = { ...formData, projectType: selectedType };

    try {
      const response = await fetch('/api/letstalk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(briefData)
      });

      const data = await response.json();
      if (data.success) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', budget: '', message: '' });
        setTimeout(() => setIsSuccess(false), 3000);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mobile-letstalk-wrapper">
      {/* Background Wave */}
      <div className="mlt-bg-wave"></div>

      <div className="mobile-letstalk-content">

        {/* HEADER */}
        <div className="mlt-header anim-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="mlt-tagline">— PROJECT BRIEF</span>
          <h1 className="mlt-title">
            Let's Work <br />
            <span className="mlt-title-outline">Together.</span>
          </h1>
          <p className="mlt-subtitle">
            Got a project in mind? Select a service and fill out the quick brief below.
          </p>
        </div>

        {/* SERVICE SELECTION GRID */}
        <div className="mlt-services-grid anim-fade-up" style={{ animationDelay: '0.2s' }}>
          {projectTypes.map((type) => (
            <div
              key={type.id}
              className={`mlt-service-card ${selectedType === type.label ? 'active' : ''}`}
              onClick={() => setSelectedType(type.label)}
            >
              <div className="mlt-service-icon">{type.icon}</div>
              <span>{type.label}</span>
              {selectedType === type.label && <FiCheckCircle className="mlt-check-icon" />}
            </div>
          ))}
        </div>

        {/* BADGES */}
        <div className="mlt-badges anim-fade-up" style={{ animationDelay: '0.3s' }}>
          <div className="mlt-badge"><FiClock /> Replies within 24h</div>
          <div className="mlt-badge"><FiCheckCircle /> Available Q1 2026</div>
        </div>

        {/* FORM CARD */}
        <div className="mlt-form-card anim-fade-up" style={{ animationDelay: '0.4s' }}>
          <div className="mlt-form-header">
            <h3>PROJECT BRIEF</h3>
            <p>Tell me a bit about what you need.</p>
          </div>

          <form onSubmit={handleSubmit} className="mlt-form">
            <div className="mlt-input-group">
              <label>Your Name</label>
              <input type="text" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="mlt-input-group">
              <label>Your Email</label>
              <input type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="mlt-input-group">
              <label>Project Budget</label>
              <select name="budget" value={formData.budget} onChange={handleChange} required>
                <option value="" disabled>Select a budget range</option>
                <option value="<500">Less than $500</option>
                <option value="500-1000">$500 - $1,000</option>
                <option value="1000-5000">$1,000 - $5,000</option>
                <option value=">5000">$5,000+</option>
              </select>
            </div>

            <div className="mlt-input-group">
              <label>Project Details</label>
              <textarea
                name="message"
                placeholder={`I need help with ${selectedType.toLowerCase()}...`}
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className={`mlt-submit-btn ${isSubmitting ? 'loading' : ''} ${isSuccess ? 'success' : ''}`}>
              {isSubmitting ? 'Sending...' : isSuccess ? 'Request Sent!' : (
                <>Send Request <FiSend /></>
              )}
            </button>
          </form>
        </div>

      </div>
      <div className="mobile-footer">
        Designed & Built by <strong>Muhammed Sufiyan Awan</strong>
      </div>
    </div>
  );
};

export default MobileLetsTalk;
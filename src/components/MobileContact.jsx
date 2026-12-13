import React, { useState } from 'react';
import './MobileContact.css';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const MobileContact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setIsSuccess(false), 3000);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mobile-contact-wrapper">
      {/* Background Wave */}
      <div className="mc-bg-wave"></div>

      <div className="mobile-contact-content">

        {/* HEADER */}
        <div className="mc-header anim-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="mc-tagline">— CONTACT ME</span>
          <h1 className="mc-title">
            Let's Build <br />
            <span className="mc-title-outline">Something Great.</span>
          </h1>
          <p className="mc-subtitle">
            Have a project in mind? Feel free to reach out. I'm available for freelance work.
          </p>
        </div>

        {/* CONTACT INFO CARDS */}
        <div className="mc-info-grid">
          <a href="mailto:programmer.mr.sufiyan@gmail.com" className="mc-info-card anim-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="mc-icon"><FiMail /></div>
            <div className="mc-info-text">
              <span>Email</span>
              <strong>programmer.mr.sufiyan@gmail.com</strong>
            </div>
          </a>

          <a href="tel:+923322905725" className="mc-info-card anim-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="mc-icon"><FiPhone /></div>
            <div className="mc-info-text">
              <span>Call</span>
              <strong>+92 332 290 5725</strong>
            </div>
          </a>

          <div className="mc-info-card anim-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="mc-icon"><FiMapPin /></div>
            <div className="mc-info-text">
              <span>Location</span>
              <strong>Karachi, Pakistan</strong>
            </div>
          </div>
        </div>

        {/* SOCIALS */}
        <div className="mc-socials anim-fade-up" style={{ animationDelay: '0.5s' }}>
          <span>Follow Me:</span>
          <div className="mc-social-icons">
            <a href="https://github.com" target="_blank" rel="noreferrer"><FiGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FiLinkedin /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FiTwitter /></a>
          </div>
        </div>

        {/* FORM */}
        <div className="mc-form-card anim-fade-up" style={{ animationDelay: '0.6s' }}>
          <div className="mc-form-header">
            <h3>SEND A MESSAGE</h3>
            <p>I usually reply within 24 hours.</p>
          </div>

          <form onSubmit={handleSubmit} className="mc-form">
            <div className="mc-input-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mc-input-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mc-input-group">
              <textarea
                name="message"
                placeholder="Tell me about your project..."
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className={`mc-submit-btn ${isSubmitting ? 'loading' : ''} ${isSuccess ? 'success' : ''}`}>
              {isSubmitting ? 'Sending...' : isSuccess ? 'Message Sent!' : (
                <>Send Message <FiSend /></>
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

export default MobileContact;
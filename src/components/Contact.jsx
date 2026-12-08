import React, { useState } from 'react';
import './Contact.css';
import { FiArrowRight, FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

// Pattern Image Import Karein
import bluePattern from '../assets/blue-pattern.jpg';

const Contact = ({ onNavigate, currentPage }) => {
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
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), // formData mein name, email, message hai
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', message: '' }); // Form clear karein
        setTimeout(() => setIsSuccess(false), 3000);
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Server se connect nahi ho paya!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="hero-outer-wrapper">
      <section className="hero-card">

        <div className="hero-bg-glow"></div>

        <div className="contact-container">

          {/* LEFT SIDE: Info & Big Text */}
          <div className="contact-left anim-slide-right" style={{ animationDelay: '0.3s' }}>

            {/* Heading with Inline Pattern Style */}
            <h1
              className="contact-title anim-slide-up"
              style={{
                backgroundImage: `url(${bluePattern})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                display: 'inline-block',
                backgroundColor: 'transparent'
              }}
            >
              LET'S BUILD <br />
              SOMETHING <br />
              GREAT.
            </h1>

            <p className="contact-subtitle">
              Have a project in mind or just want to say hi? Feel free to reach out.
              I'm currently available for freelance work.
            </p>

            <div className="contact-info-grid">
              <a href="mailto:programmer.mr.sufiyan@gmail.com" className="info-item">
                <div className="info-icon"><FiMail /></div>
                <div className="info-text">
                  <span>Email Me</span>
                  <strong>programmer.mr.sufiyan@gmail.com</strong>
                </div>
              </a>

              <a href="tel:+923322905725" className="info-item">
                <div className="info-icon"><FiPhone /></div>
                <div className="info-text">
                  <span>Call Me</span>
                  <strong>+92 332 290 5725</strong>
                </div>
              </a>

              <div className="info-item">
                <div className="info-icon"><FiMapPin /></div>
                <div className="info-text">
                  <span>Location</span>
                  <strong>Karachi, Pakistan</strong>
                </div>
              </div>
            </div>

            <div className="social-links-wrap">
              <span>Follow Me:</span>
              <div className="socials">
                <a href="https://github.com" target="_blank" rel="noreferrer"><FiGithub /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FiLinkedin /></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer"><FiTwitter /></a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Contact Form */}
          <div className="contact-right anim-slide-left" style={{ animationDelay: '0.4s' }}>
            <div className="form-card">
              <div className="form-header">
                <h3>SEND A MESSAGE</h3>
                <p>I usually reply within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="input-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className={`submit-btn ${isSubmitting ? 'loading' : ''} ${isSuccess ? 'success' : ''}`}>
                  {isSubmitting ? 'Sending...' : isSuccess ? 'Message Sent!' : (
                    <>Send Message <FiSend className="send-icon" /></>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </section>
    </div>
  );
};

export default Contact;
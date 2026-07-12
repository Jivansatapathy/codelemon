/* Contact page - Contact form with validation and submission */
import React, { useState, useEffect, useRef } from 'react';
import { submitContact } from '../utils/api';
import DotGrid from '../components/DotGrid';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [visibleElements, setVisibleElements] = useState({});
  const contactRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await submitContact(formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit form');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const animationObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elementId = entry.target.getAttribute('data-animate-id');
            if (elementId) {
              setVisibleElements(prev => ({ ...prev, [elementId]: true }));
            }
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    setTimeout(() => {
      const animatedElements = document.querySelectorAll('[data-animate-id]');
      animatedElements.forEach(el => animationObserver.observe(el));
    }, 100);

    return () => {
      const animatedElements = document.querySelectorAll('[data-animate-id]');
      animatedElements.forEach(el => animationObserver.unobserve(el));
    };
  }, []);

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <DotGrid
          dotSize={4} gap={25} baseColor="#E5E5E5" activeColor="#A0A0A0"
          proximity={120} shockRadius={250} shockStrength={5} resistance={750} returnDuration={1.5}
        />
        <div className="container">
          <div className="contact-hero-content">
            <div 
              className={`contact-badge ${visibleElements.heroBadge ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroBadge"
            >
              <span className="contact-badge-icon">◆</span>
              <span>Get in Touch</span>
            </div>
            <h1 
              className={`contact-hero-title ${visibleElements.heroTitle ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroTitle"
            >
              Let's Start a
              <span className="contact-hero-title-accent"> Conversation</span>
            </h1>
            <p 
              className={`contact-hero-description ${visibleElements.heroDesc ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroDesc"
            >
              Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-main" ref={contactRef}>
        <div className="container">
          <div className="contact-wrapper">
            {/* Contact Info Side */}
            <div 
              className={`contact-info ${visibleElements.contactInfo ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="contactInfo"
            >
              <h2 className="contact-info-title">Contact Information</h2>
              <p className="contact-info-description">
                Reach out to us through any of these channels. We're here to help you bring your ideas to life.
              </p>

              <div className="contact-info-items">
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-info-content">
                    <h3 className="contact-info-item-title">Email</h3>
                    <p className="contact-info-item-text">info@codelemon.com</p>
                    <p className="contact-info-item-text">support@codelemon.com</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="contact-info-content">
                    <h3 className="contact-info-item-title">Phone</h3>
                    <p className="contact-info-item-text">+91 98314 53360</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-info-content">
                    <h3 className="contact-info-item-title">US Office</h3>
                    <p className="contact-info-item-text">Code Lemon Technologies</p>
                    <p className="contact-info-item-text">224 W 35th St Ste 500 #2368</p>
                    <p className="contact-info-item-text">New York, NY 10001</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-info-content">
                    <h3 className="contact-info-item-title">India Office</h3>
                    <p className="contact-info-item-text">Convergence Contact Centre, Workzone</p>
                    <p className="contact-info-item-text">1st Floor, Block D2, EP&GP 2, GP Block</p>
                    <p className="contact-info-item-text">Sector V, Bidhannagar, Kolkata</p>
                    <p className="contact-info-item-text">West Bengal 700091</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="contact-info-content">
                    <h3 className="contact-info-item-title">Business Hours</h3>
                    <p className="contact-info-item-text">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="contact-info-item-text">Saturday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Side */}
            <div 
              className={`contact-form-wrapper ${visibleElements.contactForm ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="contactForm"
            >
              <div className="contact-form-header">
                <h2 className="contact-form-title">Send us a Message</h2>
                <p className="contact-form-subtitle">Fill out the form below and we'll get back to you within 24 hours.</p>
              </div>

              {success && (
                <div className="contact-message contact-message--success">
                  <i className="fas fa-check-circle"></i>
                  <span>Thank you for your message! We will get back to you soon.</span>
                </div>
              )}

              {error && (
                <div className="contact-message contact-message--error">
                  <i className="fas fa-exclamation-circle"></i>
                  <span>{error}</span>
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <div className="contact-form-group">
                    <label htmlFor="name">
                      <i className="fas fa-user"></i>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="contact-form-group">
                    <label htmlFor="email">
                      <i className="fas fa-envelope"></i>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-form-group">
                    <label htmlFor="phone">
                      <i className="fas fa-phone"></i>
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  <div className="contact-form-group">
                    <label htmlFor="subject">
                      <i className="fas fa-tag"></i>
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                    />
                  </div>
                </div>

                <div className="contact-form-group">
                  <label htmlFor="message">
                    <i className="fas fa-comment-alt"></i>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <i className="fas fa-arrow-right"></i>
                    </>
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


/* CTA Section - Professional call to action section with two buttons before footer */
import React from 'react';
import { Link } from 'react-router-dom';
import './CTASection.css';

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="cta-background-elements">
        <div className="cta-gradient-orb cta-gradient-orb--1"></div>
        <div className="cta-gradient-orb cta-gradient-orb--2"></div>
        <div className="cta-gradient-orb cta-gradient-orb--3"></div>
      </div>
      <div className="container">
        <div className="cta-content">
          <div className="cta-badge">
            <span className="cta-badge-icon">◆</span>
            <span>Get Started</span>
          </div>
          <h2 className="cta-title">
            Ready to Transform Your Business?
            <span className="cta-title-accent">Let's Build Something Amazing Together</span>
          </h2>
          <p className="cta-description">
            Join hundreds of successful businesses that trust Code Lemon Tech to deliver innovative solutions, 
            cutting-edge technology, and exceptional results. Start your journey today.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="cta-button cta-button--primary">
              <span className="cta-button-text">
                <span className="cta-button-label">Book a Call</span>
                <span className="cta-button-subtitle">Schedule a consultation</span>
              </span>
              <span className="cta-button-icon">→</span>
            </Link>
            <Link to="/case-studies" className="cta-button cta-button--secondary">
              <span className="cta-button-text">
                <span className="cta-button-label">Our Projects</span>
                <span className="cta-button-subtitle">View our work</span>
              </span>
              <span className="cta-button-icon">→</span>
            </Link>
          </div>
          <div className="cta-trust-indicators">
            <div className="cta-trust-item">
              <span className="cta-trust-number">500+</span>
              <span className="cta-trust-label">Happy Clients</span>
            </div>
            <div className="cta-trust-divider"></div>
            <div className="cta-trust-item">
              <span className="cta-trust-number">1000+</span>
              <span className="cta-trust-label">Projects Delivered</span>
            </div>
            <div className="cta-trust-divider"></div>
            <div className="cta-trust-item">
              <span className="cta-trust-number">98%</span>
              <span className="cta-trust-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;


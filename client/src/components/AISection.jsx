/* AI Section component - Future-proof Your Business With Our Intelligent AI Tech */
import React from 'react';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';
import './AISection.css';

const AISection = () => {
  const contentRef = useScrollReveal({ stagger: 0.1 });
  const happyCustomersRef = useParallax(0.25);
  const successProjectsRef = useParallax(-0.3);

  return (
    <section className="lets-talk-ai-sec">
      <span className="webskitters-text">CODE LEMON</span>
      <div className="container">
        <div className="lets-talk-ai-inner">
          <div className="lets-talk-ai-row">
            {/* Left Column - Images and Overlays */}
            <div className="lets-talk-ai-left">
              <div className="lets-talk-ai-left-inner">
                {/* Happy Customers Overlay */}
                <div
                  ref={happyCustomersRef}
                  className="ai-happy-customers"
                >
                  <div className="ai-happy-customers-profiles">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&fm=webp"
                      alt="Customer 1"
                      className="ai-profile-img"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&fm=webp"
                      alt="Customer 2"
                      className="ai-profile-img"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&fm=webp"
                      alt="Customer 3"
                      className="ai-profile-img"
                    />
                  </div>
                  <div className="ai-happy-customers-stars">
                    <span className="ai-star">★</span>
                    <span className="ai-star">★</span>
                    <span className="ai-star">★</span>
                    <span className="ai-star">★</span>
                    <span className="ai-star">★</span>
                  </div>
                  <p className="ai-happy-customers-text">Happy Customers</p>
                </div>

                {/* Glow Effect behind main image */}
                <span className="lets-talk-ai-img-glow"></span>

                {/* Main Handshake Image */}
                <figure className="lets-talk-ai-main-img">
                  <img
                    src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop&fm=webp"
                    alt="AI Technology Handshake"
                    className="lets-talk-ai-img"
                  />
                </figure>

                {/* Round Shape Background */}
                <img
                  className="lets-talk-ai-round-shp"
                  src="/Image/dot-img.svg"
                  alt="Shape"
                />

                {/* Blue Dot */}
                <img
                  className="lets-talk-ai-blue-dot"
                  src="/Image/dot-img.svg"
                  alt="Blue Dot"
                />

                {/* Success Projects Overlay */}
                <div
                  ref={successProjectsRef}
                  className="ai-success-project"
                >
                  <figure className="ai-success-project-img">
                    <img
                      src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=100&h=100&fit=crop&fm=webp"
                      alt="Success Projects"
                    />
                  </figure>
                  <p>
                    <span>20+</span> Successful Projects
                  </p>
                </div>

                {/* Glow Effect */}
                <img
                  className="lets-talk-ai-glow"
                  src="/Image/stats-blur.webp"
                  alt="Let's talk AI shape"
                />
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="lets-talk-ai-right" ref={contentRef}>
              <div className="lets-talk-ai-content-wrap">
                <div className="section-head" data-reveal>
                  <span className="toptitle ai-badge">
                    <span className="ai-badge-icon">◆</span>
                    let's Talk AI
                  </span>
                  <h2>
                    Future-proof Your Business With Our{' '}
                    <span>Intelligent AI Tech</span>
                  </h2>
                </div>

                <p className="ai-description" data-reveal>
                  Take advantage of our complete range of AI services, built to drive tangible business impact. Our robust AI systems are designed using industry best practices to streamline your business operations, strengthen customer loyalty, unlock new capabilities, and create opportunities in untapped markets.
                </p>

                <ul className="cmn-orange-cehcklist" data-reveal>
                  <li>
                    <a href="/services">AI service solutions</a>
                  </li>
                  <li>
                    <a href="/services">AI development</a>
                  </li>
                  <li>
                    <a href="/services">AI chatbot development</a>
                  </li>
                  <li>
                    <a href="/services">Generative AI consulting</a>
                  </li>
                </ul>

                <div className="lets-talk-ai-btn-wrap" data-reveal>
                  <a href="/contact" className="common-button">
                    Explore AI Tech With Us
                    <i className="btn-up-arrow">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 0L8 16M8 16L0 8M8 16L16 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <img
        className="talk-blue-marge-dot"
        src="/Image/dot-img.svg"
        alt="Dot"
      />
    </section>
  );
};

export default AISection;

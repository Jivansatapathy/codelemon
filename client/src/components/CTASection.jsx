/* CTA Section - Professional call to action section with two buttons before footer */
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CTASection.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CTASection = ({ variant }) => {
  const service = variant === 'service';
  const reveal = service ? undefined : true;
  const sectionRef = useScrollReveal({ stagger: 0.1 }, [service]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || service || prefersReducedMotion()) return;

    const tween = gsap.to(el, {
      backgroundPosition: '100% 100%',
      duration: 8,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true
    });

    return () => tween.kill();
  }, [sectionRef, service]);

  return (
    <section className={service ? 'cta-section cta-section--service' : 'cta-section'} ref={sectionRef}>
      {!service && <div className="cta-background-elements">
        <div className="cta-gradient-orb cta-gradient-orb--1"></div>
        <div className="cta-gradient-orb cta-gradient-orb--2"></div>
        <div className="cta-gradient-orb cta-gradient-orb--3"></div>
      </div>}
      <div className="container">
        <div className="cta-content">
          <div className="cta-badge" data-reveal={reveal}>
            <span className="cta-badge-icon">◆</span>
            <span>Get Started</span>
          </div>
          <h2 className="cta-title" data-reveal={reveal}>
            Ready to Transform Your Business?
            <span className="cta-title-accent">Let's Build Something Amazing Together</span>
          </h2>
          <p className="cta-description" data-reveal={reveal}>
            Join hundreds of successful businesses that trust Code Lemon Tech to deliver innovative solutions,
            cutting-edge technology, and exceptional results. Start your journey today.
          </p>
          <div className="cta-buttons" data-reveal={reveal}>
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
          <div className="cta-trust-indicators" data-reveal={reveal}>
            <div className="cta-trust-item">
              <span className="cta-trust-number">150+</span>
              <span className="cta-trust-label">Happy Clients</span>
            </div>
            <div className="cta-trust-divider"></div>
            <div className="cta-trust-item">
              <span className="cta-trust-number">500+</span>
              <span className="cta-trust-label">Projects Delivered</span>
            </div>
            <div className="cta-trust-divider"></div>
            <div className="cta-trust-item">
              <span className="cta-trust-number">98%</span>
              <span className="cta-trust-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
        {service && (
          <figure className="service-cta-photo" data-visual>
            <img src="/services/consultation.webp" alt="People reviewing work together on laptops" width="1200" height="800" loading="lazy" />
          </figure>
        )}
      </div>
    </section>
  );
};

export default CTASection;


/* About Us Page - Extraordinary and professional company overview */
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import './About.css';

const About = () => {
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [counters, setCounters] = useState({});
  const [heroStatsAnimated, setHeroStatsAnimated] = useState(false);
  const [heroCounters, setHeroCounters] = useState({});
  const [visibleElements, setVisibleElements] = useState({});
  const statsRef = useRef(null);
  const heroStatsRef = useRef(null);
  const missionRef = useRef(null);
  const valuesRef = useRef(null);
  const whyRef = useRef(null);

  const stats = [
    { number: 2022, suffix: '', label: 'Founded', icon: 'fas fa-calendar-alt' },
    { number: 500, suffix: '+', label: 'Projects Delivered', icon: 'fas fa-project-diagram' },
    { number: 150, suffix: '+', label: 'Happy Clients', icon: 'fas fa-smile' },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: 'fas fa-star' },
    { number: 50, suffix: '+', label: 'Team Members', icon: 'fas fa-users' },
    { number: 15, suffix: '+', label: 'Countries Served', icon: 'fas fa-globe' }
  ];

  const values = [
    {
      icon: 'fas fa-lightbulb',
      title: 'Innovation First',
      description: 'We stay ahead of the curve by embracing cutting-edge technologies and innovative solutions that drive real business value.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Client-Centric',
      description: 'Your success is our success. We build long-term partnerships based on trust, transparency, and exceptional service.'
    },
    {
      icon: 'fas fa-award',
      title: 'Excellence',
      description: 'We set high standards and consistently deliver quality work that exceeds expectations and drives measurable results.'
    },
    {
      icon: 'fas fa-users-cog',
      title: 'Collaboration',
      description: 'We believe in working together as a unified team, both internally and with our clients, to achieve extraordinary outcomes.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Integrity',
      description: 'We conduct business with honesty, ethical practices, and a commitment to doing what\'s right for our clients and community.'
    },
    {
      icon: 'fas fa-rocket',
      title: 'Growth Mindset',
      description: 'We continuously learn, adapt, and evolve to stay at the forefront of technology and deliver solutions that scale with your business.'
    }
  ];


  useEffect(() => {
    // Hero stats animation observer
    const heroStatsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !heroStatsAnimated) {
            setHeroStatsAnimated(true);
            
            // Animate hero counters with smooth easing
            const heroStatsData = [
              { key: 'projects', number: 500 },
              { key: 'clients', number: 150 },
              { key: 'satisfaction', number: 98 }
            ];
            
            heroStatsData.forEach((stat, index) => {
              const duration = 2500;
              const startTime = Date.now();
              const startValue = 0;
              const endValue = stat.number;
              
              // Easing function for smooth animation
              const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
              
              const animate = () => {
                const now = Date.now();
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutCubic(progress);
                const current = Math.floor(startValue + (endValue - startValue) * easedProgress);
                
                setHeroCounters(prev => ({ ...prev, [stat.key]: current }));
                
                if (progress < 1) {
                  requestAnimationFrame(animate);
                } else {
                  setHeroCounters(prev => ({ ...prev, [stat.key]: endValue }));
                }
              };
              
              // Start animation with slight delay for staggered effect
              setTimeout(() => {
                requestAnimationFrame(animate);
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    // Stats animation observer
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            setStatsAnimated(true);
            
            // Animate counters with smooth easing
            const statsData = [
              { number: 2022 },
              { number: 500 },
              { number: 150 },
              { number: 98 },
              { number: 50 },
              { number: 15 }
            ];
            
            statsData.forEach((stat, index) => {
              const duration = 2500;
              const startTime = Date.now();
              const startValue = 0;
              const endValue = stat.number;
              
              // Easing function for smooth animation
              const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
              
              const animate = () => {
                const now = Date.now();
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutCubic(progress);
                const current = Math.floor(startValue + (endValue - startValue) * easedProgress);
                
                setCounters(prev => ({ ...prev, [index]: current }));
                
                if (progress < 1) {
                  requestAnimationFrame(animate);
                } else {
                  setCounters(prev => ({ ...prev, [index]: endValue }));
                }
              };
              
              // Start animation with slight delay for staggered effect
              setTimeout(() => {
                requestAnimationFrame(animate);
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    // General animations observer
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

    // Observe hero stats
    if (heroStatsRef.current) {
      heroStatsObserver.observe(heroStatsRef.current);
    }

    // Observe stats
    if (statsRef.current) {
      statsObserver.observe(statsRef.current);
    }

    // Observe all animated elements with a small delay to ensure DOM is ready
    setTimeout(() => {
      const animatedElements = document.querySelectorAll('[data-animate-id]');
      animatedElements.forEach(el => animationObserver.observe(el));
    }, 100);

    return () => {
      if (heroStatsRef.current) {
        heroStatsObserver.unobserve(heroStatsRef.current);
      }
      if (statsRef.current) {
        statsObserver.unobserve(statsRef.current);
      }
      const animatedElements = document.querySelectorAll('[data-animate-id]');
      animatedElements.forEach(el => animationObserver.unobserve(el));
    };
  }, [statsAnimated, heroStatsAnimated]);

  return (
    <div className="about-page">
      {/* Hero Section - Clean White Design */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div 
              className={`about-hero-badge ${visibleElements.heroBadge ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroBadge"
              style={{ transitionDelay: '0s' }}
            >
              <span className="about-hero-badge-icon">◆</span>
              <span>About Code Lemon Technologies</span>
            </div>
            <h1 
              className={`about-hero-title ${visibleElements.heroTitle ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroTitle"
              style={{ transitionDelay: '0.2s' }}
            >
              Building the Future,
              <br />
              <span className="about-hero-title-accent">One Innovation at a Time</span>
            </h1>
            <p 
              className={`about-hero-description ${visibleElements.heroDesc ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroDesc"
              style={{ transitionDelay: '0.4s' }}
            >
              We are a team of passionate technologists, designers, and strategists dedicated to 
              transforming businesses through cutting-edge solutions. Since 2022, we've been helping 
              companies worldwide achieve their digital transformation goals.
            </p>
            <div 
              className={`about-hero-cta ${visibleElements.heroCta ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroCta"
              style={{ transitionDelay: '0.6s' }}
            >
              <Link to="/contact" className="about-hero-btn about-hero-btn--primary">
                Get in Touch
              </Link>
              <Link to="/case-studies" className="about-hero-btn about-hero-btn--secondary">
                View Our Work
              </Link>
            </div>
            <div 
              className={`about-hero-stats ${visibleElements.heroStats ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroStats"
              ref={heroStatsRef}
              style={{ transitionDelay: '0.8s' }}
            >
              <div className="about-hero-stat">
                <div className={`about-hero-stat-number ${heroStatsAnimated ? 'animate' : ''}`}>
                  {heroCounters.projects !== undefined ? heroCounters.projects : 0}+
                </div>
                <div className="about-hero-stat-label">Projects</div>
              </div>
              <div className="about-hero-stat-divider"></div>
              <div className="about-hero-stat">
                <div className={`about-hero-stat-number ${heroStatsAnimated ? 'animate' : ''}`}>
                  {heroCounters.clients !== undefined ? heroCounters.clients : 0}+
                </div>
                <div className="about-hero-stat-label">Clients</div>
              </div>
              <div className="about-hero-stat-divider"></div>
              <div className="about-hero-stat">
                <div className={`about-hero-stat-number ${heroStatsAnimated ? 'animate' : ''}`}>
                  {heroCounters.satisfaction !== undefined ? heroCounters.satisfaction : 0}%
                </div>
                <div className="about-hero-stat-label">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="about-mission" ref={missionRef}>
        <div className="container">
          <div className="about-mission-grid">
            <div 
              className={`about-mission-card ${visibleElements.mission1 ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="mission1"
            >
              <div 
                className={`about-mission-icon ${visibleElements.mission1Icon ? 'scale-in-visible' : 'scale-in-hidden'}`}
                data-animate-id="mission1Icon"
                style={{ transitionDelay: '0.2s' }}
              >
                <i className="fas fa-bullseye"></i>
              </div>
              <h2 
                className={`about-mission-title ${visibleElements.mission1Title ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id="mission1Title"
                style={{ transitionDelay: '0.4s' }}
              >
                Our Mission
              </h2>
              <p 
                className={`about-mission-text ${visibleElements.mission1Text ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id="mission1Text"
                style={{ transitionDelay: '0.6s' }}
              >
                To empower businesses worldwide with innovative technology solutions that drive growth, 
                efficiency, and competitive advantage. We strive to be the trusted partner that helps 
                organizations navigate the digital landscape and achieve their strategic objectives.
              </p>
            </div>
            <div 
              className={`about-mission-card ${visibleElements.mission2 ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="mission2"
            >
              <div 
                className={`about-mission-icon ${visibleElements.mission2Icon ? 'scale-in-visible' : 'scale-in-hidden'}`}
                data-animate-id="mission2Icon"
                style={{ transitionDelay: '0.2s' }}
              >
                <i className="fas fa-eye"></i>
              </div>
              <h2 
                className={`about-mission-title ${visibleElements.mission2Title ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id="mission2Title"
                style={{ transitionDelay: '0.4s' }}
              >
                Our Vision
              </h2>
              <p 
                className={`about-mission-text ${visibleElements.mission2Text ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id="mission2Text"
                style={{ transitionDelay: '0.6s' }}
              >
                To become the global leader in technology innovation, recognized for our commitment to 
                excellence, client success, and positive impact. We envision a future where technology 
                seamlessly enhances human potential and creates opportunities for all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats" ref={statsRef}>
        <div className="container">
          <div 
            className={`about-stats-header ${visibleElements.statsHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="statsHeader"
          >
            <h2 className="about-stats-title">Our Impact in Numbers</h2>
            <p className="about-stats-description">
              These numbers reflect our commitment to excellence and the trust our clients place in us.
            </p>
          </div>
          <div className="about-stats-grid">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`about-stat-card ${visibleElements[`stat${index}`] ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id={`stat${index}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="about-stat-icon">
                  <i className={stat.icon}></i>
                </div>
                <div className="about-stat-content">
                  <div className={`about-stat-number ${statsAnimated ? 'animate' : ''}`}>
                    {counters[index] !== undefined ? counters[index] : 0}{stat.suffix}
                  </div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="container">
          <div 
            className={`about-values-header ${visibleElements.valuesHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="valuesHeader"
          >
            <div className="about-values-badge">
              <span className="about-values-badge-icon">◆</span>
              <span>Our Core Values</span>
            </div>
            <h2 className="about-values-title">What Drives Us</h2>
            <p className="about-values-description">
              Our values are the foundation of everything we do. They guide our decisions, 
              shape our culture, and define how we work with our clients and each other.
            </p>
          </div>
          <div className="about-values-grid" ref={valuesRef}>
            {values.map((value, index) => (
              <div 
                key={index} 
                className={`about-value-card ${visibleElements[`value${index}`] ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id={`value${index}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="about-value-icon-wrapper">
                  <i className={value.icon}></i>
                </div>
                <h3 className="about-value-title">{value.title}</h3>
                <p className="about-value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="about-why" ref={whyRef}>
        <div className="container">
          <div className="about-why-content">
            <div 
              className={`about-why-text ${visibleElements.whyText ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="whyText"
            >
              <div className="about-why-badge">
                <span className="about-why-badge-icon">◆</span>
                <span>Why Choose Us</span>
              </div>
              <h2 className="about-why-title">
                Partner with a Team That
                <span className="about-why-title-accent"> Delivers Results</span>
              </h2>
              <p className="about-why-description">
                We don't just build software—we build solutions that transform businesses. 
                Our approach combines technical expertise with strategic thinking to deliver 
                outcomes that matter.
              </p>
              <ul className="about-why-list">
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span>Proven track record with 500+ successful projects</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span>Expert team with deep industry knowledge</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span>Cutting-edge technology stack and methodologies</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span>Dedicated support and long-term partnership</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span>Transparent communication and agile processes</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span>Competitive pricing with exceptional value</span>
                </li>
              </ul>
              <div className="about-why-cta">
                <Link to="/contact" className="about-why-button">
                  Get in Touch
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div 
              className={`about-why-visual ${visibleElements.whyVisual ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="whyVisual"
            >
              <div className="about-why-visual-card about-why-visual-card-1">
                <i className="fas fa-code"></i>
                <span>Innovation</span>
              </div>
              <div className="about-why-visual-card about-why-visual-card-2">
                <i className="fas fa-users"></i>
                <span>Teamwork</span>
              </div>
              <div className="about-why-visual-card about-why-visual-card-3">
                <i className="fas fa-trophy"></i>
                <span>Excellence</span>
              </div>
              <div className="about-why-visual-card about-why-visual-card-4">
                <i className="fas fa-rocket"></i>
                <span>Growth</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection variant="service" />
    </div>
  );
};

export default About;

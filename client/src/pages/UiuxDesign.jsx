/* UI/UX Design Page - recovered from the live site, built on the shared service-page template */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const UiuxDesign = () => {
  const lottieContainerRef = useRef(null);
  const projectsCarouselRef = useRef(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const projects = [
    {
      name: 'E-Commerce Mobile App UI/UX',
      description: 'A comprehensive UI/UX redesign for a mobile e-commerce app that resulted in a 60% increase in conversion rates, reducing cart abandonment by 45% through extensive user research and A/B testing.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'A/B Testing'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop'
    },
    {
      name: 'SaaS Dashboard UX Redesign',
      description: 'A data-driven dashboard redesign that improved user task completion time by 45% through improved information architecture, intuitive data visualization, and streamlined workflows.',
      features: ['UX Audit', 'Information Architecture', 'Visual Design', 'Design System', 'Data Visualization'],
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop'
    },
    {
      name: 'Healthcare Patient Portal Design',
      description: 'An accessible, WCAG 2.1 AA-compliant patient portal design that simplifies medical record access and appointment scheduling, resulting in a 50% reduction in support calls.',
      features: ['Accessibility Design', 'User Testing', 'Responsive Design', 'Design System', 'WCAG Compliance'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop'
    },
    {
      name: 'FinTech Mobile Banking UI',
      description: 'A secure and intuitive mobile banking app design balancing security requirements with user experience, featuring biometric authentication flows. Achieved a 4.8-star app store rating.',
      features: ['User Journey Mapping', 'Security UX', 'Prototyping', 'Usability Testing', 'Security Design'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop'
    },
    {
      name: 'Education Platform UI Design',
      description: 'An engaging learning platform design with gamification elements and progress tracking, increasing student engagement by 70% and course completion rates by 55%.',
      features: ['Gamification Design', 'User Research', 'Interactive Prototypes', 'A/B Testing', 'Learning UX'],
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop'
    },
    {
      name: 'Real Estate Web App UI',
      description: 'A property search platform design with advanced filtering, virtual tours, and a streamlined booking process, increasing property inquiries by 80%.',
      features: ['Information Architecture', 'Visual Design', 'Prototyping', 'User Testing', 'Property UX'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: 'fas fa-users', title: 'User-Centered Design', description: 'We prioritize user needs through extensive research, testing, and iterative design processes.' },
    { icon: 'fas fa-mobile-alt', title: 'Responsive & Adaptive', description: 'Seamless experiences across all devices with designs that adapt beautifully to any screen size.' },
    { icon: 'fas fa-bolt', title: 'Fast & Intuitive', description: 'Optimized user flows and interactions that reduce friction and improve conversion rates.' },
    { icon: 'fas fa-palette', title: 'Beautiful Visual Design', description: 'Stunning interfaces that balance aesthetics with functionality, creating memorable user experiences.' },
    { icon: 'fas fa-chart-line', title: 'Data-Driven Decisions', description: 'Design decisions backed by user research, analytics, and A/B testing for measurable results.' },
    { icon: 'fas fa-shield-alt', title: 'Accessibility First', description: 'Inclusive designs that meet WCAG standards, ensuring usability for all users regardless of abilities.' }
  ];

  const process = [
    { step: '01', title: 'Research & Discovery', description: 'We conduct user research, competitor analysis, and stakeholder interviews to understand goals and user needs.' },
    { step: '02', title: 'Design & Prototyping', description: 'We create wireframes, user flows, and interactive prototypes that bring your vision to life.' },
    { step: '03', title: 'Testing & Iteration', description: 'We test designs with real users, gather feedback, and iterate to ensure optimal user experience.' },
    { step: '04', title: 'Implementation & Handoff', description: 'We provide detailed design specifications, assets, and design systems ready for development.' }
  ];

  const designServices = [
    { name: 'User Research', icon: 'fas fa-search' },
    { name: 'Wireframing', icon: 'fas fa-drafting-compass' },
    { name: 'Prototyping', icon: 'fas fa-cube' },
    { name: 'Visual Design', icon: 'fas fa-paint-brush' },
    { name: 'Usability Testing', icon: 'fas fa-vial' },
    { name: 'Design Systems', icon: 'fas fa-layer-group' }
  ];
  const designServicesLoop = [...designServices, ...designServices];

  return (
    <div className="web-development-page">
      {/* Hero Section */}
      <section className="web-dev-hero">
        <DotGrid
          dotSize={4}
          gap={25}
          baseColor="#E5E5E5"
          activeColor="#A0A0A0"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
        <div className="container">
          <div className="web-dev-hero-content">
            <div className="web-dev-hero-text">
              <div className="web-dev-badge">
                <span className="web-dev-badge-icon">◆</span>
                <span>UI/UX Design</span>
              </div>
              <h1 className="web-dev-title">
                Design Exceptional User Experiences That
                <span className="web-dev-title-accent"> Convert & Delight</span>
              </h1>
              <p className="web-dev-description">
                Create intuitive, beautiful, and user-centered designs that engage your audience,
                improve conversions, and drive business growth.
              </p>
              <div className="web-dev-cta-buttons">
                <Link to="/contact" className="web-dev-btn web-dev-btn--primary">
                  Get Started Today
                </Link>
                <Link to="/case-studies" className="web-dev-btn web-dev-btn--secondary">
                  View Our Work
                </Link>
              </div>
              <div className="web-dev-stats">
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">400+</span>
                  <span className="web-dev-stat-label">Projects Designed</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">97%</span>
                  <span className="web-dev-stat-label">Client Satisfaction</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">+60%</span>
                  <span className="web-dev-stat-label">Avg. Conversion Lift</span>
                </div>
              </div>
            </div>
            <div className="web-dev-hero-animation" ref={lottieContainerRef}>
              <lottie-player
                src="https://assets5.lottiefiles.com/packages/lf20_jcikwtux.json"
                background="transparent"
                speed="1"
                style={{ width: '100%', height: '100%' }}
                loop
                autoplay
              ></lottie-player>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="web-dev-features">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Why Choose Our UI/UX Design Services?</h2>
            <p className="web-dev-section-description">
              We combine user research, strategic thinking, and creative excellence to design
              experiences that users love and businesses need.
            </p>
          </div>
          <div className="web-dev-features-grid">
            {features.map((feature, index) => (
              <div key={index} className="web-dev-feature-card">
                <div className="web-dev-feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3 className="web-dev-feature-title">{feature.title}</h3>
                <p className="web-dev-feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="web-dev-process">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Process</span>
            </div>
            <h2 className="web-dev-section-title">How We Design Your User Experience</h2>
            <p className="web-dev-section-description">
              A proven design methodology that ensures user satisfaction, business alignment, and measurable results.
            </p>
          </div>
          <div className="web-dev-process-timeline">
            {process.map((item, index) => (
              <div key={index} className="web-dev-process-step">
                <div className="web-dev-process-step-number">{item.step}</div>
                <div className="web-dev-process-step-content">
                  <h3 className="web-dev-process-step-title">{item.title}</h3>
                  <p className="web-dev-process-step-description">{item.description}</p>
                </div>
                {index < process.length - 1 && <div className="web-dev-process-connector"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="web-dev-technologies">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Our UI/UX Design Services</h2>
            <p className="web-dev-section-description">
              Comprehensive design services from research to implementation.
            </p>
          </div>
          <div className="web-dev-tech-scroll-wrapper">
            <div className="web-dev-tech-grid">
              {designServicesLoop.map((service, index) => (
                <div key={index} className="web-dev-tech-item">
                  <i className={service.icon} style={{ fontSize: '2rem', color: 'var(--brand-secondary)' }}></i>
                  <span className="web-dev-tech-name">{service.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="web-dev-projects">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Work</span>
            </div>
            <h2 className="web-dev-section-title">Featured UI/UX Design Projects</h2>
            <p className="web-dev-section-description">
              Explore some of our successful design projects that have improved user experience and business metrics.
            </p>
          </div>
          <div className="web-dev-projects-carousel" ref={projectsCarouselRef}>
            <div
              className="web-dev-projects-track"
              style={{ transform: `translateX(-${currentProjectIndex * 100}%)` }}
            >
              {projects.map((project, index) => (
                <div key={index} className="web-dev-project-slide">
                  <div className="web-dev-project-content">
                    <div className="web-dev-project-image-wrapper">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="web-dev-project-image"
                      />
                      <div className="web-dev-project-overlay"></div>
                    </div>
                    <div className="web-dev-project-info">
                      <h3 className="web-dev-project-name">{project.name}</h3>
                      <p className="web-dev-project-description">{project.description}</p>
                      <div className="web-dev-project-technologies">
                        <span className="web-dev-project-tech-label">Services:</span>
                        <div className="web-dev-project-tech-tags">
                          {project.features.map((feature, fIndex) => (
                            <span key={fIndex} className="web-dev-project-tech-tag">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="web-dev-projects-indicators">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className={`web-dev-projects-indicator ${index === currentProjectIndex ? 'active' : ''}`}
                  onClick={() => setCurrentProjectIndex(index)}
                  aria-label={`Go to project ${index + 1}`}
                ></button>
              ))}
            </div>
            <div className="web-dev-projects-nav">
              <button
                className="web-dev-projects-nav-btn web-dev-projects-nav-prev"
                onClick={() => setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length)}
                aria-label="Previous project"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <button
                className="web-dev-projects-nav-btn web-dev-projects-nav-next"
                onClick={() => setCurrentProjectIndex((prev) => (prev + 1) % projects.length)}
                aria-label="Next project"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default UiuxDesign;

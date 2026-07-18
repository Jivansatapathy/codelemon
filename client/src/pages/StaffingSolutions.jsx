/* Staffing Solutions Page - recovered from the live site, built on the shared service-page template */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const StaffingSolutions = () => {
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
      name: 'Tech Talent Acquisition Program',
      description: 'A comprehensive tech talent acquisition program that successfully placed 50+ senior developers and engineers across leading tech companies with 95% retention rate, through targeted sourcing and rigorous screening.',
      metrics: ['50+ Placements', '95% Retention', '30 Days Avg. Time', 'Tech Talent'],
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&h=600&fit=crop'
    },
    {
      name: 'Executive Search Program',
      description: 'An elite executive search program for C-level placements in Fortune 500 companies with comprehensive background verification. Successfully placed 25+ executives with 100% verification.',
      metrics: ['25+ Executives', '100% Verified', '60 Days Avg. Time', 'Executive Search'],
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop'
    },
    {
      name: 'Contract Staffing Solution',
      description: 'A flexible contract staffing solution for project-based work with seamless onboarding. Successfully deployed 200+ contractors with quick onboarding and high client satisfaction.',
      metrics: ['200+ Contractors', '24/7 Support', 'Quick Onboarding', 'Contract Staffing'],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop'
    },
    {
      name: 'Remote Team Building',
      description: 'A complete remote team setup service with talent sourcing, onboarding, and ongoing management. Successfully built 100+ remote teams with seamless integration and high productivity.',
      metrics: ['100+ Remote Teams', 'Global Talent Pool', 'Seamless Integration', 'Remote Work'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop'
    },
    {
      name: 'IT Staff Augmentation',
      description: 'An on-demand IT professionals service for short-term projects with rapid deployment. Successfully deployed 150+ IT professionals with rapid turnaround and high satisfaction.',
      metrics: ['150+ IT Professionals', '48hr Deployment', 'Expert Matching', 'IT Staffing'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop'
    },
    {
      name: 'Talent Pipeline Development',
      description: 'A long-term talent pipeline strategy with proactive sourcing and relationship building. Successfully built a pipeline of 500+ qualified candidates across industries and skill levels.',
      metrics: ['500+ Candidates', 'Active Pipeline', 'Strategic Sourcing', 'Talent Pipeline'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: 'fas fa-user-tie', title: 'Expert Talent Sourcing', description: 'Access to a vast network of pre-vetted professionals across all industries and skill levels.' },
    { icon: 'fas fa-search', title: 'Precision Matching', description: 'Advanced screening and matching process ensures the right talent for your specific needs.' },
    { icon: 'fas fa-clock', title: 'Rapid Deployment', description: 'Quick turnaround times with candidates ready to start within days, not weeks.' },
    { icon: 'fas fa-shield-alt', title: 'Verified & Vetted', description: 'Comprehensive background checks, skill assessments, and reference verification for all candidates.' },
    { icon: 'fas fa-handshake', title: 'Ongoing Support', description: 'Continuous support throughout the placement process and beyond to ensure success.' },
    { icon: 'fas fa-chart-line', title: 'Retention Focus', description: 'Proven strategies and support systems that ensure high retention rates and long-term success.' }
  ];

  const process = [
    { step: '01', title: 'Requirements Analysis', description: 'We understand your staffing needs, company culture, and specific role requirements in detail.' },
    { step: '02', title: 'Talent Sourcing & Screening', description: 'We source candidates from our network, conduct thorough screenings, and shortlist the best matches.' },
    { step: '03', title: 'Interview & Selection', description: 'We coordinate interviews, provide candidate insights, and support your decision-making process.' },
    { step: '04', title: 'Onboarding & Support', description: 'We facilitate smooth onboarding and provide ongoing support to ensure successful integration.' }
  ];

  const staffingServices = [
    { name: 'Permanent Placement', icon: 'fas fa-briefcase' },
    { name: 'Contract Staffing', icon: 'fas fa-file-contract' },
    { name: 'Executive Search', icon: 'fas fa-user-tie' },
    { name: 'IT Staff Augmentation', icon: 'fas fa-laptop-code' },
    { name: 'Remote Team Building', icon: 'fas fa-globe' },
    { name: 'Talent Consulting', icon: 'fas fa-lightbulb' }
  ];
  const staffingServicesLoop = [...staffingServices, ...staffingServices];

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
                <span>Staffing Solutions</span>
              </div>
              <h1 className="web-dev-title">
                Find The Right Talent To
                <span className="web-dev-title-accent"> Drive Your Success</span>
              </h1>
              <p className="web-dev-description">
                Connect with top-tier professionals through our comprehensive staffing solutions
                that match talent with opportunity.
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
                  <span className="web-dev-stat-number">1000+</span>
                  <span className="web-dev-stat-label">Placements Made</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">92%</span>
                  <span className="web-dev-stat-label">Retention Rate</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">30 Days</span>
                  <span className="web-dev-stat-label">Avg. Time to Fill</span>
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
            <h2 className="web-dev-section-title">Why Choose Our Staffing Solutions?</h2>
            <p className="web-dev-section-description">
              We provide comprehensive staffing services that connect businesses with exceptional
              talent, ensuring the right fit for long-term success.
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
            <h2 className="web-dev-section-title">How We Match Talent With Opportunity</h2>
            <p className="web-dev-section-description">
              A proven methodology that ensures successful placements and long-term retention.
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
            <h2 className="web-dev-section-title">Our Staffing Services</h2>
            <p className="web-dev-section-description">
              Comprehensive staffing solutions tailored to your business needs.
            </p>
          </div>
          <div className="web-dev-tech-scroll-wrapper">
            <div className="web-dev-tech-grid">
              {staffingServicesLoop.map((service, index) => (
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
            <h2 className="web-dev-section-title">Featured Staffing Success Stories</h2>
            <p className="web-dev-section-description">
              Explore some of our successful staffing placements that have transformed businesses.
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
                        <span className="web-dev-project-tech-label">Key Metrics:</span>
                        <div className="web-dev-project-tech-tags">
                          {project.metrics.map((metric, mIndex) => (
                            <span key={mIndex} className="web-dev-project-tech-tag">
                              {metric}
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

export default StaffingSolutions;

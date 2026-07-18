/* Web Development Service Page - Professional lead-generating page with Lottie animations */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const WebDevelopment = () => {
  const lottieContainerRef = useRef(null);
  const projectsCarouselRef = useRef(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    // Load Lottie player script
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
      name: 'E-Commerce Platform',
      description: 'A full-featured online marketplace with advanced payment integration and inventory management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop'
    },
    {
      name: 'SaaS Dashboard',
      description: 'Enterprise-grade analytics dashboard with real-time data visualization and reporting.',
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Chart.js'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    },
    {
      name: 'Healthcare Portal',
      description: 'Secure patient management system with HIPAA compliance and telemedicine capabilities.',
      technologies: ['Vue.js', 'Python', 'Django', 'AWS'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop'
    },
    {
      name: 'FinTech Application',
      description: 'Modern banking solution with multi-currency support and advanced security features.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'Redis'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    },
    {
      name: 'Real Estate Platform',
      description: 'Comprehensive property listing and management system with virtual tour integration.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop'
    },
    {
      name: 'Education LMS',
      description: 'Learning management system with course creation, student tracking, and assessment tools.',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop'
    }
  ];

  useEffect(() => {
    // Auto-slide projects carousel
    const interval = setInterval(() => {
      setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 5000); // Change project every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: 'fas fa-bolt',
      title: 'Lightning Fast Performance',
      description: 'Optimized code and modern architecture ensure your website loads in milliseconds, keeping visitors engaged.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Fully Responsive Design',
      description: 'Seamless experience across all devices - desktop, tablet, and mobile with pixel-perfect responsiveness.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Enterprise-Grade Security',
      description: 'Advanced security measures including SSL encryption, secure authentication, and regular security audits.'
    },
    {
      icon: 'fas fa-palette',
      title: 'Custom UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed to convert visitors into customers with exceptional user experience.'
    },
    {
      icon: 'fas fa-search',
      title: 'SEO Optimized',
      description: 'Built with SEO best practices to help your website rank higher and attract organic traffic.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Scalable Architecture',
      description: 'Future-proof solutions that grow with your business, handling increased traffic and functionality.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your business goals, target audience, and requirements to create a comprehensive development strategy.'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Our designers create wireframes and prototypes, ensuring the design aligns with your brand and user expectations.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'Expert developers build your website using cutting-edge technologies, with rigorous testing at every stage.'
    },
    {
      step: '04',
      title: 'Launch & Optimization',
      description: 'We deploy your website and continuously monitor performance, making optimizations for maximum impact.'
    }
  ];

  const technologies = [
    { name: 'React', icon: 'https://cdn.simpleicons.org/react' },
    { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs' },
    { name: 'Vue.js', icon: 'https://cdn.simpleicons.org/vuedotjs' },
    { name: 'Angular', icon: 'https://cdn.simpleicons.org/angular' },
    { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs' },
    { name: 'WordPress', icon: 'https://cdn.simpleicons.org/wordpress' }
  ];
  const technologiesLoop = [...technologies, ...technologies];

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
                <span>Web Development</span>
              </div>
              <h1 className="web-dev-title">
                Build Powerful Web Solutions That
                <span className="web-dev-title-accent"> Drive Business Growth</span>
              </h1>
              <p className="web-dev-description">
                Transform your digital presence with custom web applications that engage users, 
                convert visitors, and scale with your business.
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
                  <span className="web-dev-stat-number">500+</span>
                  <span className="web-dev-stat-label">Websites Delivered</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">98%</span>
                  <span className="web-dev-stat-label">Client Satisfaction</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">24/7</span>
                  <span className="web-dev-stat-label">Support</span>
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
            <h2 className="web-dev-section-title">Why Choose Our Web Development Services?</h2>
            <p className="web-dev-section-description">
              We combine cutting-edge technology with strategic thinking to deliver web solutions 
              that exceed expectations and drive measurable results.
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
            <h2 className="web-dev-section-title">How We Build Your Web Solution</h2>
            <p className="web-dev-section-description">
              A proven methodology that ensures quality, transparency, and successful project delivery.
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

      {/* Technologies Section */}
      <section className="web-dev-technologies">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Technologies We Use</h2>
            <p className="web-dev-section-description">
              We leverage the latest and most reliable technologies to build robust web solutions.
            </p>
          </div>
          <div className="web-dev-tech-scroll-wrapper">
            <div className="web-dev-tech-grid">
              {technologiesLoop.map((tech, index) => (
                <div key={index} className="web-dev-tech-item">
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="web-dev-tech-icon"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <span className="web-dev-tech-name">{tech.name}</span>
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
            <h2 className="web-dev-section-title">Featured Projects</h2>
            <p className="web-dev-section-description">
              Explore some of our successful web development projects that have transformed businesses.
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
                        <span className="web-dev-project-tech-label">Technologies:</span>
                        <div className="web-dev-project-tech-tags">
                          {project.technologies.map((tech, techIndex) => (
                            <span key={techIndex} className="web-dev-project-tech-tag">
                              {tech}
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

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default WebDevelopment;


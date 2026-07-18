/* Logo and Brand Design Page - recovered from the live site, built on the shared service-page template */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const BrandIdentityDesign = () => {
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
      name: 'Tech Startup Brand Identity',
      description: 'A complete brand identity transformation for a tech startup, including logo design, color palette, typography system, and comprehensive brand guidelines. The new identity helped establish strong brand recognition and increased brand awareness by 300%.',
      deliverables: ['Logo Design', 'Brand Guidelines', 'Color Palette', 'Typography', 'Icon System'],
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop'
    },
    {
      name: 'E-Commerce Brand Identity System',
      description: 'A comprehensive brand identity system for an online marketplace with cohesive visual language across all touchpoints, emphasizing trust, quality, and customer-centric values.',
      deliverables: ['Logo Suite', 'Brand System', 'Packaging Design', 'Marketing Materials', 'Brand Voice'],
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop'
    },
    {
      name: 'Healthcare Brand Refresh',
      description: 'A modern brand identity refresh for a healthcare organization that builds trust and communicates professionalism. The refresh improved brand perception and increased patient trust scores by 40%.',
      deliverables: ['Logo Redesign', 'Brand Guidelines', 'Stationery Design', 'Digital Assets', 'Brand Refresh'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop'
    },
    {
      name: 'Fashion Brand Identity',
      description: 'A luxury fashion brand identity with sophisticated typography and elegant color schemes, successfully positioning the brand in the premium market segment and increasing brand value by 250%.',
      deliverables: ['Logo Design', 'Brand Book', 'Pattern Design', 'Merchandise Design', 'Luxury Branding'],
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop'
    },
    {
      name: 'Food & Beverage Branding',
      description: 'A vibrant brand identity for a food company with appetizing visuals and memorable packaging design. The new identity increased product recognition and boosted sales by 35%.',
      deliverables: ['Logo Design', 'Packaging', 'Label Design', 'Brand Guidelines', 'Food Branding'],
      image: 'https://images.unsplash.com/photo-1556910103-2c027eb7efbe?w=800&h=600&fit=crop'
    },
    {
      name: 'SaaS Company Brand Identity',
      description: 'A tech-forward brand identity for a SaaS platform with modern aesthetics and a scalable design system, establishing a strong brand presence in the competitive SaaS market.',
      deliverables: ['Logo Suite', 'Brand System', 'Icon Library', 'Marketing Templates', 'SaaS Branding'],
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
    { icon: 'fas fa-palette', title: 'Strategic Brand Positioning', description: 'We develop brand identities that communicate your unique value proposition and resonate with your target audience.' },
    { icon: 'fas fa-eye', title: 'Memorable Visual Identity', description: 'Create distinctive logos and visual elements that make your brand instantly recognizable and memorable.' },
    { icon: 'fas fa-book', title: 'Comprehensive Brand Guidelines', description: 'Detailed brand guidelines ensure consistent application across all touchpoints, maintaining brand integrity.' },
    { icon: 'fas fa-paint-brush', title: 'Custom Color & Typography', description: 'Carefully crafted color palettes and typography systems that reflect your brand personality and values.' },
    { icon: 'fas fa-shield-alt', title: 'Scalable Design Systems', description: 'Brand identities designed to scale across digital and print media, from business cards to billboards.' },
    { icon: 'fas fa-rocket', title: 'Market-Ready Solutions', description: 'Complete brand packages ready for immediate implementation across all marketing channels and platforms.' }
  ];

  const process = [
    { step: '01', title: 'Brand Discovery', description: 'We conduct in-depth research into your business, competitors, and target audience to define your brand strategy.' },
    { step: '02', title: 'Concept Development', description: 'Our designers create multiple brand concepts, exploring different visual directions that align with your goals.' },
    { step: '03', title: 'Design Refinement', description: 'We refine the chosen concept, perfecting every detail from logo variations to color specifications.' },
    { step: '04', title: 'Brand Guidelines & Delivery', description: 'We create comprehensive brand guidelines and deliver all assets ready for implementation across all channels.' }
  ];

  const brandServices = [
    { name: 'Logo Design', icon: 'fas fa-stamp' },
    { name: 'Brand Guidelines', icon: 'fas fa-book' },
    { name: 'Color Palette', icon: 'fas fa-palette' },
    { name: 'Typography', icon: 'fas fa-font' },
    { name: 'Stationery Design', icon: 'fas fa-envelope' },
    { name: 'Packaging Design', icon: 'fas fa-box' }
  ];
  const brandServicesLoop = [...brandServices, ...brandServices];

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
                <span>Logo and Brand Design</span>
              </div>
              <h1 className="web-dev-title">
                Create Memorable Brand Identities That
                <span className="web-dev-title-accent"> Stand Out</span>
              </h1>
              <p className="web-dev-description">
                Transform your business with strategic brand identity design that communicates your
                values, connects with your audience, and drives brand recognition.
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
                  <span className="web-dev-stat-number">300+</span>
                  <span className="web-dev-stat-label">Brands Created</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">95%</span>
                  <span className="web-dev-stat-label">Client Satisfaction</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">50+</span>
                  <span className="web-dev-stat-label">Industries Served</span>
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
            <h2 className="web-dev-section-title">Why Choose Our Brand Identity Design Services?</h2>
            <p className="web-dev-section-description">
              We combine strategic thinking with creative excellence to create brand identities that
              resonate with audiences and drive business growth.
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
            <h2 className="web-dev-section-title">How We Create Your Brand Identity</h2>
            <p className="web-dev-section-description">
              A proven methodology that ensures strategic alignment, creative excellence, and brand consistency.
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
            <h2 className="web-dev-section-title">Our Brand Identity Services</h2>
            <p className="web-dev-section-description">
              Comprehensive brand identity solutions tailored to your business needs.
            </p>
          </div>
          <div className="web-dev-tech-scroll-wrapper">
            <div className="web-dev-tech-grid">
              {brandServicesLoop.map((service, index) => (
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
            <h2 className="web-dev-section-title">Featured Brand Identity Projects</h2>
            <p className="web-dev-section-description">
              Explore some of our successful brand identity projects that have transformed businesses.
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
                        <span className="web-dev-project-tech-label">Deliverables:</span>
                        <div className="web-dev-project-tech-tags">
                          {project.deliverables.map((deliverable, dIndex) => (
                            <span key={dIndex} className="web-dev-project-tech-tag">
                              {deliverable}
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

export default BrandIdentityDesign;

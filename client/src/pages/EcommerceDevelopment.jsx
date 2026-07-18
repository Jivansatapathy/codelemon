/* Ecommerce Development Service Page - Professional lead-generating page with Lottie animations */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const EcommerceDevelopment = () => {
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
      name: 'Multi-Vendor Marketplace',
      description: 'Comprehensive marketplace platform connecting buyers and sellers with advanced commission management.',
      technologies: ['Magento', 'PHP', 'MySQL', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop'
    },
    {
      name: 'Fashion E-Commerce Store',
      description: 'Stylish online fashion store with virtual try-on, size recommendations, and personalized shopping.',
      technologies: ['Shopify Plus', 'Liquid', 'React', 'Node.js'],
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop'
    },
    {
      name: 'B2B E-Commerce Platform',
      description: 'Enterprise B2B platform with bulk ordering, custom pricing, and account management features.',
      technologies: ['WooCommerce', 'WordPress', 'PHP', 'WooCommerce API'],
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&h=600&fit=crop'
    },
    {
      name: 'Subscription Box Service',
      description: 'Recurring subscription platform with customizable boxes and automated billing management.',
      technologies: ['BigCommerce', 'JavaScript', 'Stripe', 'Zapier'],
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&h=600&fit=crop'
    },
    {
      name: 'Grocery Delivery App',
      description: 'On-demand grocery delivery platform with real-time inventory and order tracking.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Twilio'],
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop'
    },
    {
      name: 'Luxury Goods Store',
      description: 'Premium e-commerce experience with AR product visualization and concierge services.',
      technologies: ['Shopify', 'Three.js', 'AR.js', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: 'fas fa-shopping-cart',
      title: 'Complete Shopping Solutions',
      description: 'Full-featured e-commerce platforms with shopping carts, checkout, and payment processing.'
    },
    {
      icon: 'fas fa-credit-card',
      title: 'Payment Integration',
      description: 'Seamless integration with multiple payment gateways including Stripe, PayPal, and Square.'
    },
    {
      icon: 'fas fa-box',
      title: 'Inventory Management',
      description: 'Advanced inventory tracking, stock alerts, and automated reordering systems.'
    },
    {
      icon: 'fas fa-chart-pie',
      title: 'Analytics & Reporting',
      description: 'Comprehensive analytics dashboard to track sales, customer behavior, and revenue metrics.'
    },
    {
      icon: 'fas fa-user-shield',
      title: 'Secure Transactions',
      description: 'PCI-compliant payment processing with SSL encryption and fraud protection.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile-Optimized',
      description: 'Fully responsive stores that provide exceptional shopping experiences on all devices.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Store Planning',
      description: 'We analyze your products, target market, and business model to design the perfect e-commerce solution.'
    },
    {
      step: '02',
      title: 'Platform Selection',
      description: 'We recommend and implement the best e-commerce platform based on your specific needs and scale.'
    },
    {
      step: '03',
      title: 'Development & Integration',
      description: 'We build your store, integrate payment systems, and set up inventory management and shipping.'
    },
    {
      step: '04',
      title: 'Launch & Growth',
      description: 'We launch your store and provide ongoing support, optimization, and marketing integration.'
    }
  ];

  const technologies = [
    { name: 'Shopify', icon: 'https://cdn.simpleicons.org/shopify' },
    { name: 'WooCommerce', icon: 'https://cdn.simpleicons.org/woocommerce' },
    { name: 'Magento', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/magento/magento-original.svg' },
    { name: 'BigCommerce', icon: 'https://cdn.simpleicons.org/bigcommerce' },
    { name: 'Stripe', icon: 'https://cdn.simpleicons.org/stripe' },
    { name: 'PayPal', icon: 'https://cdn.simpleicons.org/paypal' }
  ];
  const technologiesLoop = [...technologies, ...technologies];

  return (
    <div className="web-development-page">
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
                <span>Ecommerce Development</span>
              </div>
              <h1 className="web-dev-title">
                Build Profitable Online Stores That
                <span className="web-dev-title-accent"> Drive Sales</span>
              </h1>
              <p className="web-dev-description">
                Create powerful e-commerce platforms that convert visitors into customers, streamline operations, and scale your online business to new heights.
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
                  <span className="web-dev-stat-number">200+</span>
                  <span className="web-dev-stat-label">Stores Launched</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">$50M+</span>
                  <span className="web-dev-stat-label">Revenue Generated</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">95%</span>
                  <span className="web-dev-stat-label">Conversion Rate</span>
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

      <section className="web-dev-features">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Why Choose Our Ecommerce Development Services?</h2>
            <p className="web-dev-section-description">
              We combine proven e-commerce platforms with custom solutions to deliver stores that maximize conversions and revenue.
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

      <section className="web-dev-process">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Process</span>
            </div>
            <h2 className="web-dev-section-title">How We Build Your E-Commerce Store</h2>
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

      <section className="web-dev-technologies">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Technologies We Use</h2>
            <p className="web-dev-section-description">
              We leverage the latest and most reliable e-commerce technologies to build robust online stores.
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

      <section className="web-dev-projects">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Work</span>
            </div>
            <h2 className="web-dev-section-title">Featured Projects</h2>
            <p className="web-dev-section-description">
              Explore some of our successful e-commerce projects that have transformed businesses.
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

      <CTASection />
    </div>
  );
};

export default EcommerceDevelopment;


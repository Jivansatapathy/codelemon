/* App Development Service Page - Professional lead-generating page with Lottie animations */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const AppDevelopment = () => {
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
      name: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication and real-time transaction processing.',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop'
    },
    {
      name: 'Fitness Tracking App',
      description: 'Comprehensive fitness app with workout tracking, social features, and progress analytics.',
      technologies: ['Flutter', 'Dart', 'Firebase', 'GraphQL'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
    },
    {
      name: 'Food Delivery Platform',
      description: 'Multi-vendor food delivery app with real-time tracking, payment integration, and order management.',
      technologies: ['React Native', 'Express', 'PostgreSQL', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop'
    },
    {
      name: 'Social Media App',
      description: 'Engaging social platform with live streaming, stories, and community features.',
      technologies: ['Flutter', 'Node.js', 'Socket.io', 'AWS'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop'
    },
    {
      name: 'E-Learning Mobile App',
      description: 'Interactive learning platform with video courses, quizzes, and progress tracking.',
      technologies: ['React Native', 'Python', 'Django', 'Redis'],
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop'
    },
    {
      name: 'Healthcare App',
      description: 'Telemedicine app with video consultations, prescription management, and health records.',
      technologies: ['Flutter', 'Node.js', 'MongoDB', 'Twilio'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop'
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
      icon: 'fas fa-mobile-alt',
      title: 'Cross-Platform Development',
      description: 'Build once, deploy everywhere. Our apps work seamlessly on iOS, Android, and web platforms.'
    },
    {
      icon: 'fas fa-rocket',
      title: 'Native Performance',
      description: 'Optimized apps that deliver native-like performance with smooth animations and fast load times.'
    },
    {
      icon: 'fas fa-sync',
      title: 'Real-Time Sync',
      description: 'Keep data synchronized across all devices with real-time updates and offline capabilities.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Enterprise Security',
      description: 'Bank-level security with encryption, secure authentication, and compliance with industry standards.'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Analytics Integration',
      description: 'Built-in analytics to track user behavior, engagement, and app performance metrics.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud Backend',
      description: 'Scalable cloud infrastructure that grows with your user base and handles peak loads effortlessly.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Strategy & Planning',
      description: 'We define your app vision, target audience, and key features to create a comprehensive development roadmap.'
    },
    {
      step: '02',
      title: 'UI/UX Design',
      description: 'Our designers create intuitive, beautiful interfaces that provide exceptional user experiences.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'We build your app with clean code, implement features, and conduct thorough testing across devices.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'We help you launch on app stores and provide ongoing support, updates, and maintenance.'
    }
  ];

  const technologies = [
    { name: 'React Native', icon: 'https://cdn.simpleicons.org/react' },
    { name: 'Flutter', icon: 'https://cdn.simpleicons.org/flutter' },
    { name: 'Swift', icon: 'https://cdn.simpleicons.org/swift' },
    { name: 'Kotlin', icon: 'https://cdn.simpleicons.org/kotlin' },
    { name: 'Firebase', icon: 'https://cdn.simpleicons.org/firebase' },
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/amazonwebservices/amazonwebservices-original.svg' }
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
                <span>App Development</span>
              </div>
              <h1 className="web-dev-title">
                Build Powerful Mobile Apps That
                <span className="web-dev-title-accent"> Engage Users</span>
              </h1>
              <p className="web-dev-description">
                Transform your ideas into stunning mobile applications that captivate users, drive engagement, and deliver exceptional experiences across iOS and Android platforms.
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
                  <span className="web-dev-stat-label">Apps Delivered</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">4.8★</span>
                  <span className="web-dev-stat-label">Average Rating</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">50M+</span>
                  <span className="web-dev-stat-label">Downloads</span>
                </div>
              </div>
            </div>
            <div className="web-dev-hero-animation" ref={lottieContainerRef}>
              <lottie-player
                src="https://assets5.lottiefiles.com/packages/lf20_vybwn7df.json"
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
            <h2 className="web-dev-section-title">
              Why Choose Our App Development Services?
            </h2>
            <p className="web-dev-section-description">
              We combine cutting-edge mobile technologies with strategic thinking to deliver apps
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
            <h2 className="web-dev-section-title">How We Build Your Mobile App</h2>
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
              We leverage the latest and most reliable technologies to build robust mobile solutions.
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
              Explore some of our successful mobile app projects that have transformed businesses.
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

export default AppDevelopment;


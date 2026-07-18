/* iOS Development Service Page - Professional lead-generating page with Lottie animations */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const IOSDevelopment = () => {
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
      name: 'iOS Banking App',
      description: 'Secure iOS banking application with Face ID, Touch ID, and advanced financial features.',
      technologies: ['Swift', 'SwiftUI', 'Core Data', 'Alamofire'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop'
    },
    {
      name: 'Fitness Tracking iOS App',
      description: 'Native iOS fitness app with HealthKit integration, workout tracking, and social features.',
      technologies: ['Swift', 'UIKit', 'HealthKit', 'CloudKit'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
    },
    {
      name: 'iOS Social Media App',
      description: 'Engaging social platform with Stories, Live streaming, and AR filters for iOS.',
      technologies: ['Swift', 'SwiftUI', 'ARKit', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop'
    },
    {
      name: 'iOS E-Learning App',
      description: 'Interactive learning platform with video courses, offline downloads, and progress tracking.',
      technologies: ['Swift', 'AVFoundation', 'Core Data', 'StoreKit'],
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop'
    },
    {
      name: 'iOS Healthcare App',
      description: 'Telemedicine iOS app with video consultations and HealthKit integration.',
      technologies: ['Swift', 'SwiftUI', 'HealthKit', 'WebRTC'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop'
    },
    {
      name: 'iOS Food Delivery App',
      description: 'On-demand food delivery app with real-time tracking and Apple Pay integration.',
      technologies: ['Swift', 'UIKit', 'MapKit', 'PassKit'],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop'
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
      icon: 'fas fa-apple',
      title: 'Native iOS Development',
      description: 'Pure Swift and Objective-C apps that leverage iOS capabilities for optimal performance.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'iOS Design Guidelines',
      description: 'Apps that follow Apple\'s Human Interface Guidelines for intuitive, native experiences.'
    },
    {
      icon: 'fas fa-fingerprint',
      title: 'Biometric Security',
      description: 'Face ID, Touch ID, and advanced security features for secure user authentication.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'iCloud Integration',
      description: 'Seamless data sync across devices using CloudKit and iCloud storage.'
    },
    {
      icon: 'fas fa-wallet',
      title: 'Apple Pay Integration',
      description: 'One-tap payments with Apple Pay for frictionless checkout experiences.'
    },
    {
      icon: 'fas fa-star',
      title: 'App Store Optimization',
      description: 'Expert ASO strategies to maximize visibility and downloads on the App Store.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'iOS Strategy',
      description: 'We define your app concept, target audience, and key features aligned with iOS best practices.'
    },
    {
      step: '02',
      title: 'UI/UX Design',
      description: 'Native iOS designs that follow Apple\'s design principles and create delightful user experiences.'
    },
    {
      step: '03',
      title: 'Swift Development',
      description: 'We build your app using Swift and SwiftUI with clean architecture and best coding practices.'
    },
    {
      step: '04',
      title: 'App Store Launch',
      description: 'We handle App Store submission, review process, and help you launch successfully.'
    }
  ];

  const technologies = [
    { name: 'Swift', icon: 'https://cdn.simpleicons.org/swift' },
    { name: 'SwiftUI', icon: 'https://cdn.simpleicons.org/swift' },
    { name: 'UIKit', icon: 'https://cdn.simpleicons.org/apple' },
    { name: 'Xcode', icon: 'https://cdn.simpleicons.org/xcode' },
    { name: 'Core Data', icon: 'https://cdn.simpleicons.org/apple' },
    { name: 'ARKit', icon: 'https://cdn.simpleicons.org/apple' }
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
                <span>iOS Development</span>
              </div>
              <h1 className="web-dev-title">
                Build Premium iOS Apps That
                <span className="web-dev-title-accent"> Delight Users</span>
              </h1>
              <p className="web-dev-description">
                Create stunning native iOS applications that leverage Apple's latest technologies, deliver exceptional performance, and provide seamless user experiences.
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
                  <span className="web-dev-stat-number">150+</span>
                  <span className="web-dev-stat-label">iOS Apps Built</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">4.9★</span>
                  <span className="web-dev-stat-label">Average Rating</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">10M+</span>
                  <span className="web-dev-stat-label">Downloads</span>
                </div>
              </div>
            </div>
            <div className="web-dev-hero-animation" ref={lottieContainerRef}>
              <lottie-player
                src="https://assets5.lottiefiles.com/packages/lf20_M9p23l.json"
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
            <h2 className="web-dev-section-title">Why Choose Our iOS Development Services?</h2>
            <p className="web-dev-section-description">
              We specialize in native iOS development, creating apps that take full advantage of Apple's ecosystem and technologies.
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
            <h2 className="web-dev-section-title">How We Build Your iOS App</h2>
            <p className="web-dev-section-description">
              A proven methodology that ensures quality, transparency, and successful App Store delivery.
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
              We leverage Apple's latest technologies and frameworks to build cutting-edge iOS applications.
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
              Explore some of our successful iOS app projects that have transformed businesses.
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

export default IOSDevelopment;


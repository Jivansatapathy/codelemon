/* Software Development & Data AI Service Page - Professional lead-generating page with Lottie animations */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';
import { getProjectsByService } from '../firebase/projectsService';
import { useLottiePlayerScript } from '../hooks/useLottiePlayerScript';

const SoftwareDataAI = () => {
  const lottieContainerRef = useRef(null);

  useLottiePlayerScript();

  const fallbackProjects = [
    {
      name: 'AI-Powered Analytics Platform',
      description: 'Enterprise analytics platform with machine learning models for predictive insights and data visualization.',
      tags: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    },
    {
      name: 'Chatbot Solution',
      description: 'Intelligent chatbot with NLP capabilities for customer support and automated responses.',
      tags: ['Python', 'NLP', 'Dialogflow', 'Node.js'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop'
    },
    {
      name: 'Data Processing Pipeline',
      description: 'Automated data pipeline for real-time processing, transformation, and analysis of large datasets.',
      tags: ['Apache Spark', 'Kafka', 'Python', 'AWS'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    },
    {
      name: 'Predictive Maintenance System',
      description: 'AI-driven system that predicts equipment failures and optimizes maintenance schedules.',
      tags: ['Machine Learning', 'IoT', 'Python', 'Cloud Computing'],
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop'
    },
    {
      name: 'Recommendation Engine',
      description: 'Personalized recommendation system that increases engagement and conversion rates.',
      tags: ['Deep Learning', 'Neural Networks', 'Python', 'Redis'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    },
    {
      name: 'Computer Vision Application',
      description: 'Image recognition and analysis system for automated quality control and object detection.',
      tags: ['OpenCV', 'TensorFlow', 'Python', 'Flask'],
      image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=600&fit=crop'
    }
  ];

  const SERVICE_SLUG = 'software-data-ai';
  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    let cancelled = false;
    getProjectsByService(SERVICE_SLUG)
      .then((data) => {
        if (cancelled || !data.length) return;
        setProjects(data);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const features = [
    {
      icon: 'fas fa-brain',
      title: 'AI & Machine Learning',
      description: 'Build intelligent systems with machine learning models that learn, adapt, and make data-driven decisions.'
    },
    {
      icon: 'fas fa-database',
      title: 'Data Engineering',
      description: 'Design and implement robust data pipelines for collecting, processing, and analyzing large-scale datasets.'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with advanced analytics and visualization tools.'
    },
    {
      icon: 'fas fa-robot',
      title: 'Automation Solutions',
      description: 'Automate business processes with intelligent systems that reduce manual work and increase efficiency.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud Integration',
      description: 'Leverage cloud platforms for scalable, cost-effective AI and data processing solutions.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Data Security',
      description: 'Ensure data privacy and security with encryption, access controls, and compliance measures.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Data Assessment',
      description: 'We analyze your data sources, quality, and requirements to design the optimal solution architecture.'
    },
    {
      step: '02',
      title: 'Model Development',
      description: 'We develop and train AI/ML models tailored to your specific business needs and use cases.'
    },
    {
      step: '03',
      title: 'Integration & Testing',
      description: 'We integrate solutions into your systems and conduct rigorous testing to ensure accuracy and performance.'
    },
    {
      step: '04',
      title: 'Deployment & Optimization',
      description: 'We deploy your solution and continuously monitor, optimize, and improve model performance.'
    }
  ];

  const technologies = [
    { name: 'Python', icon: 'https://cdn.simpleicons.org/python' },
    { name: 'TensorFlow', icon: 'https://cdn.simpleicons.org/tensorflow' },
    { name: 'PyTorch', icon: 'https://cdn.simpleicons.org/pytorch' },
    { name: 'Apache Spark', icon: 'https://cdn.simpleicons.org/apachespark' },
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/amazonwebservices/amazonwebservices-original.svg' },
    { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' }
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
                <span>Software Development & Data AI</span>
              </div>
              <h1 className="web-dev-title">
                Build Intelligent Software Solutions With
                <span className="web-dev-title-accent"> AI & Data</span>
              </h1>
              <p className="web-dev-description">
                Transform your business with custom software solutions powered by artificial intelligence, machine learning, and advanced data analytics.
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
                  <span className="web-dev-stat-number">100+</span>
                  <span className="web-dev-stat-label">AI Projects</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">95%</span>
                  <span className="web-dev-stat-label">Accuracy Rate</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">10TB+</span>
                  <span className="web-dev-stat-label">Data Processed</span>
                </div>
              </div>
            </div>
            <div className="web-dev-hero-animation" ref={lottieContainerRef}>
              <lottie-player
                src="/Lottie/Software%20House.json"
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
            <h2 className="web-dev-section-title">Why Choose Our Software & AI Services?</h2>
            <p className="web-dev-section-description">
              We combine cutting-edge AI technologies with software engineering expertise to deliver intelligent solutions.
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
            <h2 className="web-dev-section-title">How We Build Your AI Solution</h2>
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
              We leverage the latest AI, ML, and data processing technologies to build robust solutions.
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
              Explore some of our successful AI and software development projects that have transformed businesses.
            </p>
          </div>
          <div className="web-dev-projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="web-dev-project-card" tabIndex={0}>
                <div className="web-dev-project-card-image-wrap">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="web-dev-project-card-image"
                    loading="lazy"
                  />
                  <div className="web-dev-project-card-overlay">
                    <p className="web-dev-project-card-description">{project.description}</p>
                    <div className="web-dev-project-tech-tags">
                      {project.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="web-dev-project-tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="web-dev-project-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Project <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="web-dev-project-card-name">{project.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="service" />
    </div>
  );
};

export default SoftwareDataAI;


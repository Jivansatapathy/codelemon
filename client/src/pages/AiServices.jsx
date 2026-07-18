/* AI Services Page - recovered from the live site, built on the shared service-page template */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';

const AiServices = () => {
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
      name: 'AI Sales Assistant Platform',
      description: 'An intelligent sales automation platform that predicts customer behavior, optimizes sales pipelines, and automates lead qualification. Features include automated email campaigns, lead scoring, sales forecasting, and real-time performance analytics.',
      technologies: ['Machine Learning', 'NLP', 'Python', 'TensorFlow', 'Sales Automation'],
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&h=600&fit=crop'
    },
    {
      name: 'Healthcare AI Diagnostic System',
      description: 'An advanced AI-powered diagnostic tool that assists medical professionals with accurate patient analysis and treatment recommendations, integrated with electronic health records.',
      technologies: ['Deep Learning', 'Computer Vision', 'Python', 'PyTorch', 'Medical AI'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop'
    },
    {
      name: 'Retail AI Analytics Platform',
      description: 'A comprehensive AI analytics system for retail businesses providing smart inventory management, demand forecasting, and customer behavior prediction to optimize stock and profitability.',
      technologies: ['Predictive Analytics', 'ML', 'Python', 'Scikit-learn', 'Retail Intelligence'],
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop'
    },
    {
      name: 'Financial AI Fraud Detection',
      description: 'An advanced fraud detection and risk assessment system using machine learning to identify suspicious transactions in real-time, with adaptive learning to stay ahead of evolving fraud tactics.',
      technologies: ['Anomaly Detection', 'ML', 'Python', 'XGBoost', 'Financial Security'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop'
    },
    {
      name: 'Manufacturing AI Quality Control',
      description: 'An AI-driven quality control and predictive maintenance system that uses computer vision to detect defects in real-time and predicts equipment failures before they occur.',
      technologies: ['IoT Integration', 'ML', 'Python', 'TensorFlow', 'Computer Vision'],
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop'
    },
    {
      name: 'Education AI Personalized Learning',
      description: 'A personalized learning assistant that adapts to individual student needs, using NLP and recommendation algorithms to create customized learning paths and real-time feedback.',
      technologies: ['NLP', 'Recommendation Systems', 'Python', 'BERT', 'EdTech'],
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: 'fas fa-brain', title: 'Custom AI Solutions', description: 'Tailored AI systems designed specifically for your business needs, from sales automation to predictive analytics.' },
    { icon: 'fas fa-chart-line', title: 'Sales Intelligence', description: 'AI-powered sales tools that predict customer behavior, optimize pricing, and automate lead qualification.' },
    { icon: 'fas fa-comments', title: 'AI Chatbot Development', description: 'Intelligent conversational AI chatbots that provide 24/7 customer support, answer queries, and automate customer interactions.' },
    { icon: 'fas fa-magic', title: 'Generative AI Development', description: 'Build powerful generative AI applications for content creation, image generation, text synthesis, and creative automation.' },
    { icon: 'fas fa-industry', title: 'Industry-Specific AI', description: 'Specialized AI solutions for healthcare, retail, finance, manufacturing, and more industries.' },
    { icon: 'fas fa-robot', title: 'Intelligent Automation', description: 'Automate repetitive tasks, streamline workflows, and enhance decision-making with smart AI systems.' },
    { icon: 'fas fa-database', title: 'Data-Driven Insights', description: 'Transform your data into actionable insights with advanced machine learning and predictive analytics.' },
    { icon: 'fas fa-eye', title: 'Computer Vision Solutions', description: 'Advanced image and video analysis systems for object detection, facial recognition, and visual content understanding.' },
    { icon: 'fas fa-language', title: 'Natural Language Processing', description: 'NLP solutions for sentiment analysis, language translation, text summarization, and intelligent document processing.' },
    { icon: 'fas fa-chart-bar', title: 'Predictive Analytics', description: 'Forecast trends, predict outcomes, and make data-driven decisions with advanced predictive modeling and analytics.' },
    { icon: 'fas fa-cog', title: 'Machine Learning Models', description: 'Custom ML model development, training, and deployment for classification, regression, clustering, and recommendation systems.' },
    { icon: 'fas fa-shield-alt', title: 'Secure & Compliant', description: 'Enterprise-grade security and compliance with industry standards including GDPR, HIPAA, and SOC 2.' }
  ];

  const industries = [
    { name: 'Sales & Marketing', solutions: ['Lead Scoring & Qualification', 'Customer Behavior Prediction', 'Dynamic Pricing Optimization', 'Chatbot & Virtual Assistants', 'Sales Forecasting', 'Email Campaign Optimization'] },
    { name: 'Healthcare', solutions: ['Medical Image Analysis', 'Drug Discovery Support', 'Patient Risk Assessment', 'Diagnostic Assistance', 'Treatment Recommendations', 'Healthcare Chatbots'] },
    { name: 'Retail & E-commerce', solutions: ['Inventory Optimization', 'Demand Forecasting', 'Personalized Recommendations', 'Price Optimization', 'Fraud Detection', 'Customer Service Automation'] },
    { name: 'Finance & Banking', solutions: ['Fraud Detection', 'Credit Risk Assessment', 'Algorithmic Trading', 'Customer Service AI', 'Regulatory Compliance', 'Anomaly Detection'] },
    { name: 'Manufacturing', solutions: ['Predictive Maintenance', 'Quality Control', 'Supply Chain Optimization', 'Production Planning', 'Defect Detection', 'Energy Management'] },
    { name: 'Education', solutions: ['Personalized Learning', 'Automated Grading', 'Student Performance Prediction', 'Content Recommendation', 'Virtual Tutors', 'Learning Analytics'] },
    { name: 'Automotive', solutions: ['Autonomous Vehicle Systems', 'Predictive Maintenance', 'Quality Control & Inspection', 'Supply Chain Optimization', 'Customer Service AI', 'Vehicle Diagnostics'] },
    { name: 'FinTech', solutions: ['Algorithmic Trading', 'Risk Assessment Models', 'Fraud Detection Systems', 'Credit Scoring AI', 'Payment Processing AI', 'Regulatory Compliance Automation'] },
    { name: 'Real Estate', solutions: ['Property Valuation AI', 'Market Trend Analysis', 'Lead Qualification & Scoring', 'Virtual Property Tours', 'Price Prediction Models', 'Customer Matching Systems'] },
    { name: 'Travel', solutions: ['Dynamic Pricing Optimization', 'Personalized Recommendations', 'Demand Forecasting', 'Customer Service Chatbots', 'Route Optimization', 'Sentiment Analysis'] },
    { name: 'Nonprofit Organizations', solutions: ['Donor Behavior Analysis', 'Fundraising Optimization', 'Volunteer Matching', 'Impact Measurement', 'Grant Application AI', 'Social Media Analytics'] },
    { name: 'Fashion & Lifestyle', solutions: ['Trend Forecasting', 'Personalized Styling', 'Inventory Management', 'Size Recommendation', 'Visual Search', 'Customer Preference Analysis'] },
    { name: 'Food & Beverage', solutions: ['Demand Forecasting', 'Recipe Optimization', 'Quality Control', 'Supply Chain Management', 'Customer Preference Analysis', 'Menu Optimization'] },
    { name: 'Sports & Fitness', solutions: ['Performance Analytics', 'Injury Prediction', 'Training Optimization', 'Player Scouting AI', 'Fan Engagement Analytics', 'Biometric Analysis'] }
  ];

  const technologies = [
    { name: 'Python', icon: 'https://cdn.simpleicons.org/python' },
    { name: 'TensorFlow', icon: 'https://cdn.simpleicons.org/tensorflow' },
    { name: 'PyTorch', icon: 'https://cdn.simpleicons.org/pytorch' },
    { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs' },
    { name: 'React', icon: 'https://cdn.simpleicons.org/react' },
    { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs' },
    { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' },
    { name: 'Kubernetes', icon: 'https://cdn.simpleicons.org/kubernetes' },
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
                <span>AI Services</span>
              </div>
              <h1 className="web-dev-title">
                Custom AI Solutions for
                <span className="web-dev-title-accent"> Sales & Beyond</span>
              </h1>
              <p className="web-dev-description">
                Transform your business with intelligent AI systems tailored for sales automation,
                customer insights, and industry-specific solutions. We build custom AI that drives
                growth across multiple industries.
              </p>
              <div className="web-dev-cta-buttons">
                <Link to="/contact" className="web-dev-btn web-dev-btn--primary">
                  Get Started
                </Link>
                <Link to="/case-studies" className="web-dev-btn web-dev-btn--secondary">
                  View Case Studies
                </Link>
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
            <h2 className="web-dev-section-title">Why Choose Our AI Services</h2>
            <p className="web-dev-section-description">
              We deliver cutting-edge AI solutions that solve real business problems and drive measurable results.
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

      {/* Industries Section (in place of the process timeline for this page) */}
      <section className="web-dev-process">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Industries</span>
            </div>
            <h2 className="web-dev-section-title">AI Solutions for Every Industry</h2>
            <p className="web-dev-section-description">
              From sales automation to healthcare diagnostics, we build custom AI solutions tailored to your industry needs.
            </p>
          </div>
          <div className="web-dev-features-grid">
            {industries.map((industry, index) => (
              <div key={index} className="web-dev-feature-card">
                <h3 className="web-dev-feature-title">{industry.name}</h3>
                <div className="web-dev-project-tech-tags">
                  {industry.solutions.map((solution, sIndex) => (
                    <span key={sIndex} className="web-dev-project-tech-tag">
                      {solution}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="web-dev-technologies">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Our AI Technology Stack</h2>
            <p className="web-dev-section-description">
              We leverage the latest AI technologies and frameworks to build powerful, scalable solutions.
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
            <h2 className="web-dev-section-title">AI Projects We've Built</h2>
            <p className="web-dev-section-description">
              Explore some of our successful AI implementations across different industries.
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

export default AiServices;

/* Case Studies Page - Showcase of detailed client success stories */
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import './CaseStudies.css';

const CaseStudies = () => {
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [counters, setCounters] = useState({});
  const statsRef = useRef(null);

  const caseStudies = [
    {
      id: 1,
      client: 'Fashion Retail Co.',
      title: 'E-Commerce Platform Transformation',
      category: 'Ecommerce Development',
      industry: 'Retail & Fashion',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      challenge: 'Outdated platform struggling with high traffic and poor conversion rates',
      solution: 'Built a modern, scalable e-commerce platform with advanced features',
      results: {
        revenue: '+250%',
        traffic: '+180%',
        conversion: '+45%',
        loadTime: '-60%'
      },
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      duration: '6 months',
      team: '8 members'
    },
    {
      id: 2,
      client: 'Tech Solutions Inc.',
      title: 'Enterprise Analytics Dashboard',
      category: 'Web Development',
      industry: 'Technology',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      challenge: 'Lack of real-time insights and data visualization capabilities',
      solution: 'Developed comprehensive analytics platform with ML-powered insights',
      results: {
        users: '+500%',
        engagement: '+320%',
        retention: '+85%',
        efficiency: '+70%'
      },
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Chart.js', 'Python'],
      duration: '4 months',
      team: '6 members'
    },
    {
      id: 3,
      client: 'Finance First Bank',
      title: 'Mobile Banking App Revolution',
      category: 'App Development',
      industry: 'Banking & Finance',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
      challenge: 'Legacy banking system with poor mobile experience and security concerns',
      solution: 'Created secure, feature-rich mobile banking app with biometric authentication',
      results: {
        downloads: '2M+',
        rating: '4.8★',
        transactions: '+400%',
        security: '100%'
      },
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Biometric API'],
      duration: '8 months',
      team: '10 members'
    },
    {
      id: 4,
      client: 'Data Insights Corp.',
      title: 'AI-Powered Analytics Platform',
      category: 'Software Development & Data AI',
      industry: 'Data Analytics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      challenge: 'Manual data processing and lack of predictive capabilities',
      solution: 'Built AI-driven analytics platform with machine learning models',
      results: {
        accuracy: '95%',
        insights: '+600%',
        efficiency: '+70%',
        cost: '-40%'
      },
      technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Apache Spark'],
      duration: '7 months',
      team: '9 members'
    },
    {
      id: 5,
      client: 'MedCare Systems',
      title: 'Healthcare Portal & Telemedicine',
      category: 'Web Development',
      industry: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      challenge: 'Inefficient patient management and limited telemedicine capabilities',
      solution: 'Developed HIPAA-compliant healthcare portal with telemedicine features',
      results: {
        patients: '+300%',
        satisfaction: '98%',
        efficiency: '+55%',
        waitTime: '-65%'
      },
      technologies: ['Vue.js', 'Python', 'Django', 'AWS', 'WebRTC'],
      duration: '9 months',
      team: '12 members'
    }
  ];

  const stats = [
    { number: 150, suffix: '+', label: 'Case Studies', icon: 'fas fa-folder-open' },
    { number: 98, suffix: '%', label: 'Success Rate', icon: 'fas fa-chart-line' },
    { number: 500, suffix: '+', label: 'Happy Clients', icon: 'fas fa-smile' },
    { number: 50, suffix: '+', label: 'Industries Served', icon: 'fas fa-industry' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            setStatsAnimated(true);
            
            // Animate counters
            const statsData = [
              { number: 150 },
              { number: 98 },
              { number: 500 },
              { number: 50 }
            ];
            
            statsData.forEach((stat, index) => {
              const duration = 2000;
              const steps = 60;
              const increment = stat.number / steps;
              let current = 0;
              
              const timer = setInterval(() => {
                current += increment;
                if (current >= stat.number) {
                  setCounters(prev => ({ ...prev, [index]: stat.number }));
                  clearInterval(timer);
                } else {
                  setCounters(prev => ({ ...prev, [index]: Math.floor(current) }));
                }
              }, duration / steps);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [statsAnimated]);

  return (
    <div className="case-studies-page">
      {/* Hero Section */}
      <section className="case-studies-hero">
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
          <div className="case-studies-hero-content">
            <div className="case-studies-badge">
              <span className="case-studies-badge-icon">◆</span>
              <span>Success Stories</span>
            </div>
            <h1 className="case-studies-hero-title">
              Real Results From
              <span className="case-studies-hero-title-accent"> Real Clients</span>
            </h1>
            <p className="case-studies-hero-description">
              Discover how we've helped businesses across industries achieve remarkable growth, 
              improve efficiency, and exceed their goals through innovative technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="case-studies-stats" ref={statsRef}>
        <div className="container">
          <div className="case-studies-stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="case-studies-stat-card">
                <div className="case-studies-stat-icon">
                  <i className={stat.icon}></i>
                </div>
                <div className="case-studies-stat-content">
                  <div className={`case-studies-stat-number ${statsAnimated ? 'animate' : ''}`}>
                    {counters[index] !== undefined ? counters[index] : 0}{stat.suffix}
                  </div>
                  <div className="case-studies-stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="case-studies-main">
        <div className="container">
          <div className="case-studies-grid">
            {caseStudies.map((study) => (
              <Link 
                key={study.id} 
                to={`/case-study/${study.id}`}
                className="case-study-card"
              >
                <div className="case-study-image-wrapper">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="case-study-image"
                  />
                  <div className="case-study-overlay">
                    <div className="case-study-category">{study.category}</div>
                  </div>
                </div>
                <div className="case-study-content">
                  <div className="case-study-client">{study.client}</div>
                  <h3 className="case-study-title">{study.title}</h3>
                  <p className="case-study-industry">{study.industry}</p>
                  <p className="case-study-challenge">{study.challenge}</p>
                  <div className="case-study-results-preview">
                    {Object.entries(study.results).slice(0, 2).map(([key, value], index) => (
                      <div key={index} className="case-study-result-preview">
                        <div className="case-study-result-value">{value}</div>
                        <div className="case-study-result-label">{key}</div>
                      </div>
                    ))}
                  </div>
                  <div className="case-study-link">
                    Read Full Case Study <i className="fas fa-arrow-right"></i>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;

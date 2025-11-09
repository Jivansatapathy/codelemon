/* Projects Page - Professional showcase of client projects with filters, stats, and animations */
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import CTASection from '../components/CTASection';
import './Projects.css';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [counters, setCounters] = useState({});
  const statsRef = useRef(null);

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'app', name: 'App Development' },
    { id: 'ecommerce', name: 'Ecommerce' },
    { id: 'ai', name: 'AI & Data' },
    { id: 'ios', name: 'iOS' }
  ];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'ecommerce',
      client: 'Fashion Retail Co.',
      description: 'A full-featured online marketplace with advanced payment integration and inventory management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      results: {
        revenue: '+250%',
        traffic: '+180%',
        conversion: '+45%'
      },
      year: '2024'
    },
    {
      id: 2,
      title: 'SaaS Analytics Dashboard',
      category: 'web',
      client: 'Tech Solutions Inc.',
      description: 'Enterprise-grade analytics dashboard with real-time data visualization and reporting.',
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Chart.js'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      results: {
        users: '+500%',
        engagement: '+320%',
        retention: '+85%'
      },
      year: '2024'
    },
    {
      id: 3,
      title: 'Mobile Banking App',
      category: 'app',
      client: 'Finance First Bank',
      description: 'Secure mobile banking application with biometric authentication and real-time transaction processing.',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
      results: {
        downloads: '2M+',
        rating: '4.8★',
        transactions: '+400%'
      },
      year: '2024'
    },
    {
      id: 4,
      title: 'AI-Powered Analytics Platform',
      category: 'ai',
      client: 'Data Insights Corp.',
      description: 'Enterprise analytics platform with machine learning models for predictive insights.',
      technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      results: {
        accuracy: '95%',
        insights: '+600%',
        efficiency: '+70%'
      },
      year: '2023'
    },
    {
      id: 5,
      title: 'Healthcare Portal',
      category: 'web',
      client: 'MedCare Systems',
      description: 'Secure patient management system with HIPAA compliance and telemedicine capabilities.',
      technologies: ['Vue.js', 'Python', 'Django', 'AWS'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      results: {
        patients: '+300%',
        satisfaction: '98%',
        efficiency: '+55%'
      },
      year: '2023'
    },
    {
      id: 6,
      title: 'iOS Fitness App',
      category: 'ios',
      client: 'FitLife Wellness',
      description: 'Native iOS fitness app with HealthKit integration, workout tracking, and social features.',
      technologies: ['Swift', 'SwiftUI', 'HealthKit', 'CloudKit'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      results: {
        downloads: '500K+',
        rating: '4.9★',
        engagement: '+280%'
      },
      year: '2024'
    },
    {
      id: 7,
      title: 'Food Delivery Platform',
      category: 'app',
      client: 'QuickBite Delivery',
      description: 'Multi-vendor food delivery app with real-time tracking, payment integration, and order management.',
      technologies: ['React Native', 'Express', 'PostgreSQL', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop',
      results: {
        orders: '+450%',
        revenue: '+320%',
        rating: '4.7★'
      },
      year: '2024'
    },
    {
      id: 8,
      title: 'Real Estate Platform',
      category: 'web',
      client: 'Property Pro Realty',
      description: 'Comprehensive property listing and management system with virtual tour integration.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      results: {
        listings: '+200%',
        views: '+350%',
        conversions: '+60%'
      },
      year: '2023'
    },
    {
      id: 9,
      title: 'Chatbot Solution',
      category: 'ai',
      client: 'Customer Support Plus',
      description: 'Intelligent chatbot with NLP capabilities for customer support and automated responses.',
      technologies: ['Python', 'NLP', 'Dialogflow', 'Node.js'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
      results: {
        responses: '24/7',
        satisfaction: '92%',
        efficiency: '+80%'
      },
      year: '2023'
    }
  ];

  const stats = [
    { number: 500, suffix: '+', label: 'Projects Completed', icon: 'fas fa-project-diagram' },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: 'fas fa-smile' },
    { number: 150, suffix: '+', label: 'Happy Clients', icon: 'fas fa-users' },
    { number: 50, suffix: '+', label: 'Awards Won', icon: 'fas fa-trophy' }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const displayedProjects = filteredProjects.slice(0, visibleProjects);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            setStatsAnimated(true);
            
            // Animate counters
            const statsData = [
              { number: 500 },
              { number: 98 },
              { number: 150 },
              { number: 50 }
            ];
            
            statsData.forEach((stat, index) => {
              const duration = 2000; // 2 seconds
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

  const loadMore = () => {
    setVisibleProjects(prev => prev + 6);
  };

  return (
    <div className="projects-page">
      {/* Hero Section */}
      <section className="projects-hero">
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
          <div className="projects-hero-content">
            <div className="projects-badge">
              <span className="projects-badge-icon">◆</span>
              <span>Our Portfolio</span>
            </div>
            <h1 className="projects-hero-title">
              Transforming Ideas Into
              <span className="projects-hero-title-accent"> Successful Projects</span>
            </h1>
            <p className="projects-hero-description">
              Explore our portfolio of innovative solutions that have helped businesses achieve remarkable growth, 
              improve efficiency, and exceed their goals.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="projects-stats" ref={statsRef}>
        <div className="container">
          <div className="projects-stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="projects-stat-card">
                <div className="projects-stat-icon">
                  <i className={stat.icon}></i>
                </div>
                <div className="projects-stat-content">
                  <div className={`projects-stat-number ${statsAnimated ? 'animate' : ''}`}>
                    {counters[index] !== undefined ? counters[index] : 0}{stat.suffix}
                  </div>
                  <div className="projects-stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-main">
        <div className="container">
          {/* Filter Tabs */}
          <div className="projects-filters">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`projects-filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setVisibleProjects(6);
                }}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {displayedProjects.map((project) => (
              <div key={project.id} className="projects-card">
                <div className="projects-card-image-wrapper">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="projects-card-image"
                  />
                  <div className="projects-card-overlay">
                    <div className="projects-card-year">{project.year}</div>
                    <div className="projects-card-category">{project.category.toUpperCase()}</div>
                  </div>
                </div>
                <div className="projects-card-content">
                  <div className="projects-card-client">{project.client}</div>
                  <h3 className="projects-card-title">{project.title}</h3>
                  <p className="projects-card-description">{project.description}</p>
                  <div className="projects-card-technologies">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="projects-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="projects-card-results">
                    {Object.entries(project.results).map(([key, value], index) => (
                      <div key={index} className="projects-result-item">
                        <div className="projects-result-value">{value}</div>
                        <div className="projects-result-label">{key}</div>
                      </div>
                    ))}
                  </div>
                  <Link to={`/project/${project.id}`} className="projects-card-link">
                    View Case Study <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleProjects < filteredProjects.length && (
            <div className="projects-load-more">
              <button onClick={loadMore} className="projects-load-more-btn">
                Load More Projects
                <i className="fas fa-chevron-down"></i>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section - Full Width */}
      <CTASection />
    </div>
  );
};

export default Projects;


/* Projects Page - Portfolio showcase sourced from the same serviceProjects
   Firestore collection managed at /admin/projects, so anything added/edited
   there (per service) shows up here automatically. Falls back to the seed
   data if Firestore is empty/unreachable. */
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import CTASection from '../components/CTASection';
import { getAllProjects } from '../firebase/projectsService';
import { servicesList } from '../data/servicesList';
import { serviceProjectsSeed } from '../data/serviceProjectsSeed';
import './Projects.css';

const serviceLabel = (slug) => servicesList.find((s) => s.slug === slug)?.label || slug;

const Projects = () => {
  const [projects, setProjects] = useState(serviceProjectsSeed);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [counters, setCounters] = useState({});
  const statsRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    getAllProjects()
      .then((data) => {
        if (cancelled || !data.length) return;
        setProjects(data);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const categories = [
    { id: 'all', name: 'All Projects' },
    ...servicesList.map((s) => ({ id: s.slug, name: s.label })),
  ];

  const stats = [
    { number: 500, suffix: '+', label: 'Projects Completed', icon: 'fas fa-project-diagram' },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: 'fas fa-smile' },
    { number: 150, suffix: '+', label: 'Happy Clients', icon: 'fas fa-users' },
    { number: 50, suffix: '+', label: 'Awards Won', icon: 'fas fa-trophy' }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.service === selectedCategory);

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
              <div key={project.id || `${project.service}-${project.name}`} className="projects-card">
                <div className="projects-card-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="projects-card-image"
                  />
                  <div className="projects-card-overlay">
                    <div className="projects-card-category">{serviceLabel(project.service)}</div>
                  </div>
                </div>
                <div className="projects-card-content">
                  <h3 className="projects-card-title">{project.name}</h3>
                  <p className="projects-card-description">{project.description}</p>
                  {project.tags?.length > 0 && (
                    <div className="projects-card-technologies">
                      {project.tags.map((tag, index) => (
                        <span key={index} className="projects-tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="projects-card-link">
                      View Project <i className="fas fa-arrow-up-right-from-square"></i>
                    </a>
                  ) : (
                    <Link to={`/${project.service}`} className="projects-card-link">
                      View on Service Page <i className="fas fa-arrow-right"></i>
                    </Link>
                  )}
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


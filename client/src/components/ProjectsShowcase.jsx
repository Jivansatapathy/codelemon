/* Projects Showcase - Home page section spotlighting one project per service.
   Pulls the first project (by `order`) for each service from the database, falling
   back to the same seed data used to bootstrap the admin panel so the section
   never looks empty before anything's been added there. */
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProjects } from '../services/projectsService';
import { servicesList } from '../data/servicesList';
import { serviceProjectsSeed } from '../data/serviceProjectsSeed';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ProjectsShowcase.css';

const pickOnePerService = (list) => {
  const map = {};
  list.forEach((p) => {
    if (!map[p.service] || (p.order ?? 0) < (map[p.service].order ?? 0)) {
      map[p.service] = p;
    }
  });
  return map;
};

const fallbackMap = pickOnePerService(serviceProjectsSeed);

const ProjectsShowcase = () => {
  const [projectMap, setProjectMap] = useState(fallbackMap);
  const [activeSlug, setActiveSlug] = useState(servicesList[0].slug);
  const sectionRef = useScrollReveal({ stagger: 0.08 });

  useEffect(() => {
    let cancelled = false;
    getAllProjects()
      .then((data) => {
        if (cancelled || !data.length) return;
        setProjectMap((prev) => ({ ...prev, ...pickOnePerService(data) }));
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const activeService = servicesList.find((s) => s.slug === activeSlug);
  const activeProject = projectMap[activeSlug];

  const tags = useMemo(() => activeProject?.tags || [], [activeProject]);

  return (
    <section className="ProjectsShowcase" ref={sectionRef}>
      <div className="ProjectsShowcase__mesh" aria-hidden="true"></div>
      <div className="container">
        <div className="ProjectsShowcase__header" data-reveal>
          <span className="ProjectsShowcase__eyebrow">
            <span className="ProjectsShowcase__eyebrow-dot"></span> Our Work
          </span>
          <h2 className="ProjectsShowcase__title">
            One Project, <span>Every Service</span>
          </h2>
          <p className="ProjectsShowcase__subtitle">
            A quick look at what we build across each of our service lines - pick a service to see it in action.
          </p>
        </div>

        <div className="ProjectsShowcase__body" data-reveal>
          <div className="ProjectsShowcase__nav" role="tablist" aria-label="Services">
            {servicesList.map((service, index) => (
              <button
                key={service.slug}
                role="tab"
                aria-selected={service.slug === activeSlug}
                className={`ProjectsShowcase__nav-item ${service.slug === activeSlug ? 'is-active' : ''}`}
                onClick={() => setActiveSlug(service.slug)}
              >
                <span className="ProjectsShowcase__nav-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="ProjectsShowcase__nav-label">{service.label}</span>
                <span className="ProjectsShowcase__nav-arrow">→</span>
              </button>
            ))}
          </div>

          {activeProject && (
            <div className="ProjectsShowcase__spotlight" key={activeSlug}>
              <div className="ProjectsShowcase__spotlight-image">
                <img src={activeProject.image} alt={activeProject.name} loading="lazy" />
              </div>
              <div className="ProjectsShowcase__spotlight-info">
                <span className="ProjectsShowcase__spotlight-service">{activeService.label}</span>
                <h3 className="ProjectsShowcase__spotlight-name">{activeProject.name}</h3>
                <p className="ProjectsShowcase__spotlight-description">{activeProject.description}</p>
                {tags.length > 0 && (
                  <div className="ProjectsShowcase__spotlight-tags">
                    {tags.map((tag, i) => (
                      <span key={i} className="ProjectsShowcase__spotlight-tag">{tag}</span>
                    ))}
                  </div>
                )}
                <div className="ProjectsShowcase__spotlight-actions">
                  {activeProject.link && (
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ProjectsShowcase__spotlight-link ProjectsShowcase__spotlight-link--primary"
                    >
                      View Project <i className="fas fa-arrow-up-right-from-square"></i>
                    </a>
                  )}
                  <Link to={`/${activeSlug}`} className="ProjectsShowcase__spotlight-link">
                    Explore {activeService.label} <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;

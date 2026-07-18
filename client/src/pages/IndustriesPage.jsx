/* Industries Page - recovered from the live site, one chapter per industry with challenges/solutions */
import React from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import CTASection from '../components/CTASection';
import { industries } from '../data/industriesData';
import './Industries.css';

const industryIcons = {
  'financial-services': 'fa-landmark',
  healthcare: 'fa-heartbeat',
  'retail-ecommerce': 'fa-shopping-cart',
  manufacturing: 'fa-industry',
  education: 'fa-graduation-cap',
  'staffing-solutions': 'fa-users',
  'real-estate': 'fa-building',
  'logistics-transportation': 'fa-truck',
  automotive: 'fa-car',
  fintech: 'fa-credit-card',
  travel: 'fa-plane',
  nonprofit: 'fa-hand-holding-heart',
  'fashion-lifestyle': 'fa-tshirt',
  'food-beverage': 'fa-utensils',
  'sports-fitness': 'fa-dumbbell',
};

const IndustriesPage = () => {
  const scrollToIndustry = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="industries-page">
      {/* Hero Section */}
      <section className="industries-hero">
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
          <div className="industries-hero-content">
            <div className="industries-eyebrow">Our Expertise</div>
            <h1 className="industries-hero-title">Industries We Serve</h1>
            <p className="industries-hero-subtitle">
              We deliver tailored digital solutions across diverse industries, transforming complex
              challenges into scalable, user-centric platforms that drive measurable business outcomes.
            </p>
            <div className="industries-hero-cta">
              <Link to="/contact" className="industries-btn industries-btn--primary">
                Start Your Project
              </Link>
              <Link to="/contact" className="industries-btn industries-btn--ghost">
                Let's Talk Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Nav Grid */}
      <section className="industries-nav">
        <div className="container">
          <h2 className="industries-nav-title">Select Your Industry</h2>
          <p className="industries-nav-subtitle">Click on an industry to explore our solutions</p>
          <div className="industries-nav-grid">
            {industries.map((ind) => (
              <button
                key={ind.id}
                className="industries-nav-item"
                onClick={() => scrollToIndustry(ind.id)}
              >
                <span className="industries-nav-icon">
                  <i className={`fas ${industryIcons[ind.id] || 'fa-briefcase'}`}></i>
                </span>
                <span className="industries-nav-text">{ind.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Chapters */}
      {industries.map((ind, index) => (
        <section
          key={ind.id}
          id={ind.id}
          className={`industries-chapter ${index % 2 === 1 ? 'industries-chapter--alt' : ''}`}
        >
          <div className="container">
            <div className="industries-chapter-header">
              <span className="industries-chapter-eyebrow">{ind.eyebrow}</span>
              <h2 className="industries-chapter-title">{ind.title}</h2>
              <p className="industries-chapter-headline">{ind.headline}</p>
              <div className="industries-chapter-tags">
                {ind.industryList.map((item, i) => (
                  <span key={i} className="industries-chapter-tag">{item}</span>
                ))}
              </div>
            </div>

            <div className="industries-chapter-grid">
              <div className="industries-issues">
                <h3 className="industries-panel-title">Challenges We Solve</h3>
                {ind.issues.map((issue, i) => (
                  <div key={i} className="industries-issue-item">
                    <h4>{issue.title}</h4>
                    <p>{issue.description}</p>
                  </div>
                ))}
              </div>
              <div className="industries-solutions">
                <h3 className="industries-panel-title">Our Solutions</h3>
                {ind.solutions.map((sol, i) => (
                  <div key={i} className="industries-solution-item">
                    <div className="industries-solution-check">
                      <i className="fas fa-check"></i>
                    </div>
                    <div className="industries-solution-content">
                      <h4>{sol.title}</h4>
                      <p>{sol.description}</p>
                    </div>
                    <span className="industries-solution-metric">{sol.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTASection />
    </div>
  );
};

export default IndustriesPage;

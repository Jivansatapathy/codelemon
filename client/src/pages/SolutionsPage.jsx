/* Solutions Page - recovered from the live site, grid of 20 industry solution cards */
import React from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import CTASection from '../components/CTASection';
import { solutions } from '../data/solutionsData';
import './Solutions.css';

const SolutionsPage = () => {
  return (
    <div className="solutions-page">
      <section className="solutions-hero">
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
          <div className="solutions-hero-content">
            <h1 className="solutions-title">
              Solutions <span className="solutions-title-blue">We Offer</span>
            </h1>
            <p className="solutions-subtitle">
              At Code Lemon Technologies, we offer end-to-end digital transformation with expert web
              design solutions and development services. Partner with us to access comprehensive
              solutions accelerating your business growth and driving long-term success.
            </p>
          </div>
        </div>
      </section>

      <section className="solutions-grid-section">
        <div className="container">
          <div className="solutions-grid">
            {solutions.map((solution) => (
              <div key={solution.id} className="solutions-card">
                <div className="solutions-card-icon">
                  <i className={`fas ${solution.icon}`}></i>
                </div>
                <h3 className="solutions-card-title">{solution.title}</h3>
                <p className="solutions-card-description">{solution.description}</p>
                <Link to="/contact" className="solutions-card-arrow" aria-label={`Get started with ${solution.title}`}>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default SolutionsPage;

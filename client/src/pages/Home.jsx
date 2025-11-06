/* Home page - Landing page with hero, KPIs, featured products, and CTA */
import React from 'react';
import Hero from '../components/Hero';
import './Home.css';

const Home = () => {
  return (
    <div className="Home">
      <Hero />
      <section className="Home__section">
        <div className="container">
          <h2 className="Home__section-title">Welcome to Code Lemon Tech</h2>
          <p className="Home__section-text">
            We deliver innovative IT solutions that drive business growth and digital transformation.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;


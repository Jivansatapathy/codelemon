/* 404 Not Found Page - Shown for any URL that doesn't match a registered route */
import React from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import './NotFound.css';

const NotFound = () => {
  return (
    <section className="not-found">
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
        <div className="not-found-content">
          <span className="not-found-code">404</span>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-description">
            The page you're looking for doesn't exist or may have been moved. Let's get you back on track.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="not-found-button not-found-button--primary">
              Back to Home
            </Link>
            <Link to="/contact" className="not-found-button not-found-button--secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;

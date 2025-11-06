/* Footer component - Site footer with links, copyright, and social media */
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="Footer">
      <div className="container">
        <div className="Footer__content">
          <div className="Footer__section">
            <h4 className="Footer__title">Services</h4>
            <ul className="Footer__links">
              <li><Link to="/services">All Services</Link></li>
              <li><Link to="/products">Products</Link></li>
            </ul>
          </div>
          <div className="Footer__section">
            <h4 className="Footer__title">Company</h4>
            <ul className="Footer__links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="Footer__section">
            <h4 className="Footer__title">Resources</h4>
            <ul className="Footer__links">
              <li><Link to="/case-studies">Case Studies</Link></li>
            </ul>
          </div>
        </div>
        <div className="Footer__bottom">
          <p>&copy; {new Date().getFullYear()} Code Lemon Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


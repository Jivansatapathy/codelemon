/* Header component - Navigation bar with logo, links, and CTA button */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Prevent body scroll when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className={`Header ${isScrolled ? 'Header--scrolled' : ''}`}>
      <div className="container">
        <div className="Header__wrapper">
          <Link to="/" className="Header__logo" onClick={() => setIsMobileMenuOpen(false)}>
            <img 
              src="/Image/codelemnotechlogo.png" 
              alt="Code Lemon Tech" 
              className="Header__logo-image"
            />
          </Link>
          
          <nav className={`Header__nav ${isMobileMenuOpen ? 'Header__nav--open' : ''}`}>
            <Link to="/" className="Header__nav-logo" onClick={() => setIsMobileMenuOpen(false)}>
              <img 
                src="/Image/codelemnotechlogo.png" 
                alt="Code Lemon Tech" 
                className="Header__nav-logo-image"
              />
            </Link>
            <div className="Header__nav-links">
              <Link to="/services" className="Header__link" onClick={() => setIsMobileMenuOpen(false)}>
                Services <span className="Header__link-chevron">▼</span>
              </Link>
              <Link to="/products" className="Header__link" onClick={() => setIsMobileMenuOpen(false)}>
                Products <span className="Header__link-chevron">▼</span>
              </Link>
              <Link to="/about" className="Header__link" onClick={() => setIsMobileMenuOpen(false)}>
                Company <span className="Header__link-chevron">▼</span>
              </Link>
              <Link to="/case-studies" className="Header__link" onClick={() => setIsMobileMenuOpen(false)}>
                Resources <span className="Header__link-chevron">▼</span>
              </Link>
              <Link to="/contact" className="Header__link" onClick={() => setIsMobileMenuOpen(false)}>
                Contact Us
              </Link>
            </div>
            <Link to="/contact" className="Header__cta-button" onClick={() => setIsMobileMenuOpen(false)}>
              Book a Free Consultation
            </Link>
          </nav>

          <button
            className={`Header__menu-toggle ${isMobileMenuOpen ? 'Header__menu-toggle--active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="Header__menu-line Header__menu-line--top"></span>
            <span className="Header__menu-line Header__menu-line--middle"></span>
            <span className="Header__menu-line Header__menu-line--bottom"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;


/* Header component - Navigation bar with logo, links, dropdowns, and CTA button */
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const servicesDropdownRef = useRef(null);
  const resourcesDropdownRef = useRef(null);
  const dropdownTimeoutRef = useRef(null);

  const services = [
    { 
      name: 'Web Development', 
      path: '/web-development', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
    },
    { 
      name: 'App Development', 
      path: '/app-development', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
    },
    { 
      name: 'Ecommerce Development', 
      path: '/ecommerce-development', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
    },
    { 
      name: 'iOS Development', 
      path: '/ios-development', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5a5 5 0 1 1 7 7"/></svg>
    },
    { 
      name: 'Digital Reach', 
      path: '/digital-reach', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
    },
    { 
      name: 'Software Development', 
      path: '/software-data-ai', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
    }
  ];

  const resources = [
    { 
      name: 'Projects', 
      path: '/projects', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
    },
    { 
      name: 'Case Studies', 
      path: '/case-studies', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
    },
    { 
      name: 'Blog', 
      path: '/blog', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target)) &&
        (resourcesDropdownRef.current && !resourcesDropdownRef.current.contains(event.target))
      ) {
        setActiveDropdown(null);
      }
    };

    if (activeDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeDropdown]);

  const handleDropdownToggle = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleDropdownEnter = (dropdownName) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    if (!isMobileMenuOpen) {
      setActiveDropdown(dropdownName);
    }
  };

  const handleDropdownLeave = () => {
    if (!isMobileMenuOpen) {
      dropdownTimeoutRef.current = setTimeout(() => {
        setActiveDropdown(null);
      }, 200); // Small delay to allow moving to dropdown
    }
  };

  return (
    <header className={`Header ${isScrolled ? 'Header--scrolled' : ''}`}>
      <div className="container">
        <div className="Header__wrapper">
          <Link to="/" className="Header__logo" onClick={handleLinkClick}>
            <img 
              src="/Image/codelemnotechlogo.png" 
              alt="Code Lemon Tech" 
              className="Header__logo-image"
            />
          </Link>
          
          <nav className={`Header__nav ${isMobileMenuOpen ? 'Header__nav--open' : ''}`}>
            <Link to="/" className="Header__nav-logo" onClick={handleLinkClick}>
              <img 
                src="/Image/codelemnotechlogo.png" 
                alt="Code Lemon Tech" 
                className="Header__nav-logo-image"
              />
            </Link>
            <div className="Header__nav-links">
              <Link to="/" className="Header__link" onClick={handleLinkClick}>
                Home
              </Link>
              
              <div 
                className="Header__dropdown-wrapper"
                ref={servicesDropdownRef}
                onMouseEnter={() => handleDropdownEnter('services')}
                onMouseLeave={handleDropdownLeave}
              >
                <button 
                  className="Header__link Header__link--dropdown"
                  onClick={() => handleDropdownToggle('services')}
                >
                  Services <span className="Header__link-chevron">▼</span>
                </button>
                {activeDropdown === 'services' && (
                  <div 
                    className="Header__dropdown Header__dropdown--services"
                    onMouseEnter={() => handleDropdownEnter('services')}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <div className="Header__dropdown-grid">
                      {services.map((service, index) => (
                        <Link
                          key={index}
                          to={service.path}
                          className="Header__dropdown-item"
                          onClick={handleLinkClick}
                        >
                          <span className="Header__dropdown-icon">{service.icon}</span>
                          <span>{service.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div 
                className="Header__dropdown-wrapper"
                ref={resourcesDropdownRef}
                onMouseEnter={() => handleDropdownEnter('resources')}
                onMouseLeave={handleDropdownLeave}
              >
                <button 
                  className="Header__link Header__link--dropdown"
                  onClick={() => handleDropdownToggle('resources')}
                >
                  Resources <span className="Header__link-chevron">▼</span>
                </button>
                {activeDropdown === 'resources' && (
                  <div 
                    className="Header__dropdown Header__dropdown--resources"
                    onMouseEnter={() => handleDropdownEnter('resources')}
                    onMouseLeave={handleDropdownLeave}
                  >
                    {resources.map((resource, index) => (
                      <Link
                        key={index}
                        to={resource.path}
                        className="Header__dropdown-item"
                        onClick={handleLinkClick}
                      >
                        <span className="Header__dropdown-icon">{resource.icon}</span>
                        <span>{resource.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/about" className="Header__link" onClick={handleLinkClick}>
                About Us
              </Link>

              <Link to="/investors" className="Header__link" onClick={handleLinkClick}>
                Investors
              </Link>
              
              <Link to="/contact" className="Header__link" onClick={handleLinkClick}>
                Contact Us
              </Link>
            </div>
          </nav>

          <Link to="/contact" className="Header__cta-button" onClick={handleLinkClick}>
            Book a call
          </Link>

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

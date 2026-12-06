/* Header component - Navigation bar matching the live site's navbar exactly */
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const servicesTimeoutRef = useRef(null);
  const resourcesTimeoutRef = useRef(null);
  const location = useLocation();

  const services = [
    { name: 'Web Development', path: '/web-development' },
    { name: 'App Development', path: '/app-development' },
    { name: 'Ecommerce Development', path: '/ecommerce-development' },
    { name: 'iOS Development', path: '/ios-development' },
    { name: 'Digital Reach', path: '/digital-reach' },
    { name: 'AI Services', path: '/ai-services' },
    { name: 'Software Development', path: '/software-data-ai' },
    { name: 'Logo and Brand Design', path: '/brand-identity-design' },
    { name: 'UI/UX Design', path: '/uiux-design' },
    { name: 'Cloud Services', path: '/cloud-services' },
    { name: 'Staffing Solutions', path: '/staffing-solutions' },
    { name: 'SAP Consulting & Training', path: '/sap-consulting' }
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    return () => {
      clearTimeout(servicesTimeoutRef.current);
      clearTimeout(resourcesTimeoutRef.current);
    };
  }, []);

  const handleServicesEnter = () => {
    clearTimeout(servicesTimeoutRef.current);
    setServicesOpen(true);
  };
  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => setServicesOpen(false), 200);
  };
  const handleResourcesEnter = () => {
    clearTimeout(resourcesTimeoutRef.current);
    setResourcesOpen(true);
  };
  const handleResourcesLeave = () => {
    resourcesTimeoutRef.current = setTimeout(() => setResourcesOpen(false), 200);
  };

  const resourcesActive = ['/projects', '/blog', '/solutions'].includes(location.pathname);
  const callHref = 'tel:+919831453360';

  return (
    <nav className="navbar" aria-label="Main navigation" data-nav>
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" className="logo-link" onClick={closeMenu}>
            <img src="/Image/codelemnotechlogo.png" alt="Code Lemon Tech Logo" className="logo-img" />
          </Link>
        </div>

        <div className="nav-divider"></div>

        <div id="public-navigation" className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="nav-menu-logo">
            <Link to="/" className="nav-menu-logo-link" onClick={closeMenu}>
              <img src="/Image/codelemnotechlogo.png" alt="Code Lemon Tech Logo" className="nav-menu-logo-img" />
            </Link>
          </div>

          <ul className="nav-list">
            <li className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
              <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
            </li>
            <li className={`nav-item ${location.pathname === '/about' ? 'active' : ''}`}>
              <Link to="/about" className="nav-link" onClick={closeMenu}>About Us</Link>
            </li>
            <li
              className="nav-item dropdown"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button type="button" className="nav-link" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>
                Services <i className="fas fa-chevron-down" aria-hidden="true"></i>
              </button>
              {servicesOpen && (
                <div className="dropdown-menu" onMouseEnter={handleServicesEnter} onMouseLeave={handleServicesLeave}>
                  {services.map((service, index) => (
                    <Link key={index} to={service.path} className="dropdown-item" onClick={closeMenu}>
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li className={`nav-item ${location.pathname === '/industries' ? 'active' : ''}`}>
              <Link to="/industries" className="nav-link" onClick={closeMenu}>Industries</Link>
            </li>
            <li
              className={`nav-item dropdown ${resourcesActive ? 'active' : ''}`}
              onMouseEnter={handleResourcesEnter}
              onMouseLeave={handleResourcesLeave}
            >
              <button type="button" className="nav-link" aria-expanded={resourcesOpen} onClick={() => setResourcesOpen(!resourcesOpen)}>
                Resources <i className="fas fa-chevron-down" aria-hidden="true"></i>
              </button>
              {resourcesOpen && (
                <div className="dropdown-menu resources-dropdown" onMouseEnter={handleResourcesEnter} onMouseLeave={handleResourcesLeave}>
                  <Link to="/projects" className="dropdown-item" onClick={closeMenu}>Projects</Link>
                  <Link to="/blog" className="dropdown-item" onClick={closeMenu}>Blog</Link>
                  <Link to="/solutions" className="dropdown-item" onClick={closeMenu}>Solutions</Link>
                </div>
              )}
            </li>
            <li className={`nav-item ${location.pathname === '/investors' ? 'active' : ''}`}>
              <Link to="/investors" className="nav-link" onClick={closeMenu}>Investors</Link>
            </li>
            <li className={`nav-item ${location.pathname === '/careers' ? 'active' : ''}`}>
              <Link to="/careers" className="nav-link" onClick={closeMenu}>Careers</Link>
            </li>
            <li className={`nav-item ${location.pathname === '/contact' ? 'active' : ''}`}>
              <Link to="/contact" className="nav-link" onClick={closeMenu}>Contact Us</Link>
            </li>
          </ul>

          <div className="mobile-only">
            <div className="nav-call">
              <button className="nav-call-wrap" onClick={() => window.open(callHref, '_blank')}>
                <i className="fas fa-phone"></i>
                <span>Call Us</span>
              </button>
            </div>
          </div>
        </div>

        <div className="nav-divider"></div>

        <a className="nav-contact" href={callHref} aria-label="Call Code Lemon Technologies">
          <span className="nav-contact-info">
            <span className="contact-text">Call Any Time</span>
            <span className="contact-number">
              +919831453360
            </span>
          </span>
          <span className="contact-icon" aria-hidden="true">
            <i className="fas fa-phone"></i>
          </span>
        </a>

        <button
          className={`nav-toggle ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="public-navigation"
        >
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
        </button>
      </div>

      <div className={`nav-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
    </nav>
  );
};

export default Header;

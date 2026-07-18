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
    { name: 'Staffing Solutions', path: '/staffing-solutions' }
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
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" className="logo-link" onClick={closeMenu}>
            <img src="/Image/codelemnotechlogo.png" alt="Code Lemon Tech Logo" className="logo-img" />
          </Link>
        </div>

        <div className="nav-divider"></div>

        <div className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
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
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>
                Services <i className="fas fa-chevron-down"></i>
              </a>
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
              onClick={() => setResourcesOpen(!resourcesOpen)}
            >
              <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>
                Resources <i className="fas fa-chevron-down"></i>
              </a>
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

        <div className="nav-contact">
          <div className="nav-contact-info">
            <div className="contact-text">Call Any Time</div>
            <div className="contact-number" onClick={() => window.open(callHref, '_blank')} style={{ cursor: 'pointer' }}>
              +919831453360
            </div>
          </div>
          <div className="contact-icon">
            <i className="fas fa-phone"></i>
          </div>
        </div>

        <button
          className={`nav-toggle ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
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

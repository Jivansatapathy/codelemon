/* Header component - Navigation bar matching the live site's navbar exactly */
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimeoutRef = useRef(null);
  const location = useLocation();

  const serviceGroups = [
    {
      title: 'Development',
      items: [
        { name: 'Web Development', path: '/web-development' },
        { name: 'App Development', path: '/app-development' },
        { name: 'iOS Development', path: '/ios-development' },
        { name: 'Ecommerce Development', path: '/ecommerce-development' },
        { name: 'Software Development', path: '/software-data-ai' }
      ]
    },
    {
      title: 'AI, Cloud & Consulting',
      items: [
        { name: 'AI Services', path: '/ai-services' },
        { name: 'Cloud Services', path: '/cloud-services' },
        { name: 'SAP Consulting & Training', path: '/sap-consulting' },
        { name: 'Staffing Solutions', path: '/staffing-solutions' }
      ]
    },
    {
      title: 'Design & Growth',
      items: [
        { name: 'UI/UX Design', path: '/uiux-design' },
        { name: 'Logo and Brand Design', path: '/brand-identity-design' },
        { name: 'Digital Reach', path: '/digital-reach' }
      ]
    }
  ];

  const resources = [
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Solutions', path: '/solutions' }
  ];

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMenu(null);
  };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => () => clearTimeout(closeTimeoutRef.current), []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Hover is mouse-only so a touch tap opens the menu through onClick without toggling it shut.
  const hoverProps = (menu) => ({
    onPointerEnter: (event) => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(closeTimeoutRef.current);
      setOpenMenu(menu);
    },
    onPointerLeave: (event) => {
      if (event.pointerType !== 'mouse') return;
      closeTimeoutRef.current = setTimeout(() => setOpenMenu(null), 400);
    }
  });
  const toggleMenu = (menu) => setOpenMenu((current) => (current === menu ? null : menu));

  const servicesActive = serviceGroups.some((group) => group.items.some((item) => item.path === location.pathname));
  const resourcesActive = resources.some((item) => item.path === location.pathname);
  const dropdownLink = (item) => (
    <Link
      key={item.path}
      to={item.path}
      className="dropdown-item"
      aria-current={location.pathname === item.path ? 'page' : undefined}
      onClick={closeMenu}
    >
      {item.name}
    </Link>
  );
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
              className={`nav-item dropdown has-mega ${servicesActive ? 'active' : ''}`}
              {...hoverProps('services')}
            >
              <button type="button" className="nav-link" aria-expanded={openMenu === 'services'} onClick={() => toggleMenu('services')}>
                Services <i className="fas fa-chevron-down" aria-hidden="true"></i>
              </button>
              {openMenu === 'services' && (
                <div className="dropdown-menu mega-menu">
                  {serviceGroups.map((group) => (
                    <div className="mega-group" key={group.title}>
                      <p className="mega-title">{group.title}</p>
                      {group.items.map(dropdownLink)}
                    </div>
                  ))}
                </div>
              )}
            </li>
            <li className={`nav-item ${location.pathname === '/industries' ? 'active' : ''}`}>
              <Link to="/industries" className="nav-link" onClick={closeMenu}>Industries</Link>
            </li>
            <li
              className={`nav-item dropdown ${resourcesActive ? 'active' : ''}`}
              {...hoverProps('resources')}
            >
              <button type="button" className="nav-link" aria-expanded={openMenu === 'resources'} onClick={() => toggleMenu('resources')}>
                Resources <i className="fas fa-chevron-down" aria-hidden="true"></i>
              </button>
              {openMenu === 'resources' && (
                <div className="dropdown-menu resources-dropdown">
                  {resources.map(dropdownLink)}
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

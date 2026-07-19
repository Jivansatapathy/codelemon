/* Tech Capabilities Section - Displays technology logos in a grid */
import React from 'react';
import DotGrid from './DotGrid';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './TechCapabilities.css';

const TechCapabilities = () => {
  const sectionRef = useScrollReveal({ stagger: 0.04, y: 16 });

  const technologies = [
    {
      name: 'WordPress',
      icon: 'https://cdn.simpleicons.org/wordpress'
    },
    {
      name: 'React',
      icon: 'https://cdn.simpleicons.org/react'
    },
    {
      name: 'Angular',
      icon: 'https://cdn.simpleicons.org/angular'
    },
    {
      name: 'Node.js',
      icon: 'https://cdn.simpleicons.org/nodedotjs'
    },
    {
      name: 'WooCommerce',
      icon: 'https://cdn.simpleicons.org/woocommerce'
    },
    {
      name: 'Webflow',
      icon: 'https://cdn.simpleicons.org/webflow'
    },
    {
      name: 'Shopify',
      icon: 'https://cdn.simpleicons.org/shopify'
    },
    {
      name: 'React Native',
      icon: 'https://cdn.simpleicons.org/react'
    },
    {
      name: 'PHP',
      icon: 'https://cdn.simpleicons.org/php'
    },
    {
      name: 'Squarespace',
      icon: 'https://cdn.simpleicons.org/squarespace'
    },
    {
      name: 'Python',
      icon: 'https://cdn.simpleicons.org/python'
    },
    {
      name: 'Magento',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/magento.svg'
    },
    {
      name: 'GoHighLevel',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/go.svg'
    },
    {
      name: 'HubSpot',
      icon: 'https://cdn.simpleicons.org/hubspot'
    },
    {
      name: 'Laravel',
      icon: 'https://cdn.simpleicons.org/laravel'
    },
    {
      name: 'Flutter',
      icon: 'https://cdn.simpleicons.org/flutter'
    }
  ];

  return (
    <section className="tech-capabilities" ref={sectionRef}>
      <DotGrid dotSize={3} gap={30} baseColor="#C7D9E3" activeColor="#00A6FB" proximity={110} shockRadius={200} shockStrength={4} resistance={750} returnDuration={1.5} />
      <div className="container">
        <div className="tech-capabilities-header" data-reveal>
          <div className="tech-capabilities-badge">
            <span className="tech-capabilities-badge-icon">◆</span>
            <span>TECHNOLOGY</span>
          </div>
          <h2 className="tech-capabilities-title">Our Tech Capabilities</h2>
        </div>
        <div className="tech-capabilities-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-capability-item" data-reveal>
              <div className="tech-capability-icon-wrapper">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="tech-capability-icon"
                  onError={(e) => {
                    // Fallback to a placeholder if icon fails to load
                    e.target.src = `https://via.placeholder.com/80/CCCCCC/FFFFFF?text=${tech.name.charAt(0)}`;
                  }}
                />
              </div>
              <span className="tech-capability-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechCapabilities;


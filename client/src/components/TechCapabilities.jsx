/* Tech Capabilities Section - Displays technology logos in a grid */
import React from 'react';
import './TechCapabilities.css';

const TechCapabilities = () => {
  const technologies = [
    {
      name: 'WordPress',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/wordpress.svg'
    },
    {
      name: 'React',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/react.svg'
    },
    {
      name: 'Angular',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/angular.svg'
    },
    {
      name: 'Node.js',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/nodedotjs.svg'
    },
    {
      name: 'WooCommerce',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/woocommerce.svg'
    },
    {
      name: 'Webflow',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/webflow.svg'
    },
    {
      name: 'Shopify',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/shopify.svg'
    },
    {
      name: 'React Native',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/react.svg'
    },
    {
      name: 'PHP',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/php.svg'
    },
    {
      name: 'Squarespace',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/squarespace.svg'
    },
    {
      name: 'Python',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/python.svg'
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
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/hubspot.svg'
    },
    {
      name: 'Laravel',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/laravel.svg'
    },
    {
      name: 'Flutter',
      icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/flutter.svg'
    }
  ];

  return (
    <section className="tech-capabilities">
      <div className="container">
        <div className="tech-capabilities-header">
          <div className="tech-capabilities-badge">
            <span className="tech-capabilities-badge-icon">◆</span>
            <span>TECHNOLOGY</span>
          </div>
          <h2 className="tech-capabilities-title">Our Tech Capabilities</h2>
        </div>
        <div className="tech-capabilities-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-capability-item">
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


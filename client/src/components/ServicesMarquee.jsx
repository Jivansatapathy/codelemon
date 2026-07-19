/* Services Marquee - Dark scrolling strip below the Hero listing all service lines
   (replaces the earlier client-logo strip in this spot). */
import React from 'react';
import { servicesList } from '../data/servicesList';
import './ServicesMarquee.css';

const ServicesMarquee = () => {
  // Duplicate the list multiple times for a seamless infinite scroll
  const duplicated = [...servicesList, ...servicesList, ...servicesList, ...servicesList];

  return (
    <section className="ServicesMarquee">
      <div className="container">
        <div className="ServicesMarquee__scroll-wrapper">
          <div className="ServicesMarquee__wrapper">
            {duplicated.map((service, index) => (
              <div key={index} className="ServicesMarquee__item">
                <span className="ServicesMarquee__name">{service.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesMarquee;

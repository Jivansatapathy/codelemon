/* Services Section component - Displays company services with hover effects and images */
import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ServicesSection.css';

const ServicesSection = () => {
  const sectionRef = useScrollReveal({ stagger: 0.06 });

  return (
    <section className="services" ref={sectionRef}>
      <div className="services-container">
        <div className="services-header">
          <div className="services-badge" data-reveal>
            <span className="services-badge-icon">◆</span>
            <span>Services</span>
          </div>
          <h2 className="services-title" data-reveal>Your Needs, Our Expertise</h2>
          <p className="services-description" data-reveal>
            Your Vision, Our Expertise — Together, we bring ideas to life with tailored solutions that deliver real results. Let's build something amazing.
          </p>
        </div>

        <div className="services-content">
          <div className="services-list">
            <div
              className="service-item"
              data-service="web-development"
              data-reveal
              onClick={() => window.location.href = '/web-development'}
              style={{cursor: 'pointer'}}
            >
              <div className="service-number">01</div>
              <div className="service-details">
                <h3 className="service-title">Web Development</h3>
                <p className="service-description">
                  Custom web solutions that elevate your online presence. We build responsive, high-performance websites and web applications using modern technologies, ensuring seamless user experiences and optimal performance across all devices.
                </p>
              </div>
              <button className="service-arrow" onClick={(e) => { e.stopPropagation(); window.location.href = '/web-development'; }}>
                <span className="arrow-icon">↗</span>
              </button>
              <div className="service-hover-image">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80&fm=webp" alt="Web Development" loading="lazy" />
              </div>
            </div>
            
            <div 
              className="service-item" 
              data-service="app-development"
              data-reveal
              onClick={() => window.location.href = '/app-development'} 
              style={{cursor: 'pointer'}}
            >
              <div className="service-number">02</div>
              <div className="service-details">
                <h3 className="service-title">App Development</h3>
                <p className="service-description">
                  Native and cross-platform mobile applications that engage users and drive business growth. We develop feature-rich apps for Android and iOS, delivering intuitive interfaces and robust functionality that users love.
                </p>
              </div>
              <button className="service-arrow" onClick={(e) => { e.stopPropagation(); window.location.href = '/app-development'; }}>
                <span className="arrow-icon">↗</span>
              </button>
              <div className="service-hover-image">
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80&fm=webp" alt="App Development" loading="lazy" />
              </div>
            </div>
            
            <div 
              className="service-item" 
              data-service="ecommerce-development"
              data-reveal
              onClick={() => window.location.href = '/ecommerce-development'} 
              style={{cursor: 'pointer'}}
            >
              <div className="service-number">03</div>
              <div className="service-details">
                <h3 className="service-title">Ecommerce Development</h3>
                <p className="service-description">
                  Powerful e-commerce platforms that drive sales and enhance customer experience. We create scalable online stores with secure payment gateways, inventory management, and seamless shopping experiences that convert visitors into customers.
                </p>
              </div>
              <button className="service-arrow" onClick={(e) => { e.stopPropagation(); window.location.href = '/ecommerce-development'; }}>
                <span className="arrow-icon">↗</span>
              </button>
              <div className="service-hover-image">
                <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80&fm=webp" alt="Ecommerce Development" loading="lazy" />
              </div>
            </div>
            
            <div 
              className="service-item" 
              data-service="ios-development"
              data-reveal
              onClick={() => window.location.href = '/ios-development'} 
              style={{cursor: 'pointer'}}
            >
              <div className="service-number">04</div>
              <div className="service-details">
                <h3 className="service-title">iOS Development</h3>
                <p className="service-description">
                  Premium iOS applications built with Swift and modern iOS frameworks. We deliver polished, App Store-ready apps that leverage the latest Apple technologies, ensuring exceptional performance and user experience on iPhone and iPad.
                </p>
              </div>
              <button className="service-arrow" onClick={(e) => { e.stopPropagation(); window.location.href = '/ios-development'; }}>
                <span className="arrow-icon">↗</span>
              </button>
              <div className="service-hover-image">
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80&fm=webp" alt="iOS Development" loading="lazy" />
              </div>
            </div>
            
            <div 
              className="service-item" 
              data-service="digital-reach"
              data-reveal
              onClick={() => window.location.href = '/digital-reach'} 
              style={{cursor: 'pointer'}}
            >
              <div className="service-number">05</div>
              <div className="service-details">
                <h3 className="service-title">Digital Reach</h3>
                <p className="service-description">
                  Strategic digital marketing solutions that expand your market reach and drive growth. We combine SEO, social media, content marketing, and data analytics to create campaigns that deliver measurable results and ROI.
                </p>
              </div>
              <button className="service-arrow" onClick={(e) => { e.stopPropagation(); window.location.href = '/digital-reach'; }}>
                <span className="arrow-icon">↗</span>
              </button>
              <div className="service-hover-image">
                <img src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&q=80&fm=webp" alt="Digital Reach" loading="lazy" />
              </div>
            </div>
            
            <div 
              className="service-item" 
              data-service="software-development"
              data-reveal
              onClick={() => window.location.href = '/software-development'} 
              style={{cursor: 'pointer'}}
            >
              <div className="service-number">06</div>
              <div className="service-details">
                <h3 className="service-title">Software Development</h3>
                <p className="service-description">
                  Custom software solutions tailored to your business needs. We develop robust, scalable applications using cutting-edge technologies, from enterprise systems to specialized software that streamlines operations and boosts productivity.
                </p>
              </div>
              <button className="service-arrow" onClick={(e) => { e.stopPropagation(); window.location.href = '/software-development'; }}>
                <span className="arrow-icon">↗</span>
              </button>
              <div className="service-hover-image">
                <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80&fm=webp" alt="Software Development" loading="lazy" />
              </div>
            </div>
            
            <div 
              className="service-item" 
              data-service="digital-marketing"
              data-reveal
              onClick={() => window.location.href = '/digital-marketing'} 
              style={{cursor: 'pointer'}}
            >
              <div className="service-number">07</div>
              <div className="service-details">
                <h3 className="service-title">Digital Marketing</h3>
                <p className="service-description">
                  Comprehensive digital marketing strategies that boost your brand visibility and drive conversions. We offer SEO, PPC, social media marketing, email campaigns, and content marketing to help you reach and engage your target audience effectively.
                </p>
              </div>
              <button className="service-arrow" onClick={(e) => { e.stopPropagation(); window.location.href = '/digital-marketing'; }}>
                <span className="arrow-icon">↗</span>
              </button>
              <div className="service-hover-image">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80&fm=webp" alt="Digital Marketing" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;


/* Services Section component - Flip-card grid of all services, recovered from the live site */
import React from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ServicesSection.css';

const ServicesSection = () => {
  const headerRef = useScrollReveal({ stagger: 0.1 });

  const services = [
    {
      title: 'Web Development',
      path: '/web-development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&fm=webp',
      description: 'Custom web solutions that elevate your online presence. We build responsive, high-performance websites and web applications using modern technologies.'
    },
    {
      title: 'App Development',
      path: '/app-development',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80&fm=webp',
      description: 'Native and cross-platform mobile applications that engage users and drive business growth. We develop feature-rich apps for Android and iOS.'
    },
    {
      title: 'Ecommerce Development',
      path: '/ecommerce-development',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&fm=webp',
      description: 'Powerful e-commerce platforms that drive sales and enhance customer experience. We create scalable online stores with secure payment gateways.'
    },
    {
      title: 'iOS Development',
      path: '/ios-development',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80&fm=webp',
      description: 'Premium iOS applications built with Swift and modern iOS frameworks. We deliver polished, App Store-ready apps that leverage the latest Apple technologies.'
    },
    {
      title: 'Digital Reach',
      path: '/digital-reach',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80&fm=webp',
      description: 'Strategic digital marketing solutions that expand your market reach and drive growth. We combine SEO, social media, content marketing, and data analytics.'
    },
    {
      title: 'Software Development',
      path: '/software-data-ai',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80&fm=webp',
      description: 'Custom software solutions tailored to your business needs. We develop robust, scalable applications using cutting-edge technologies.'
    },
    {
      title: 'Logo and Brand Design',
      path: '/brand-identity-design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80&fm=webp',
      description: 'Create memorable brand identities that stand out and connect with your audience. We design comprehensive brand systems including logos and guidelines.'
    },
    {
      title: 'UI/UX Design',
      path: '/uiux-design',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&q=80&fm=webp',
      description: 'Design exceptional user experiences that convert and delight. We create intuitive, beautiful, and user-centered designs that engage your audience.'
    },
    {
      title: 'Cloud Services',
      path: '/cloud-services',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80&fm=webp',
      description: 'Accelerate your business with scalable cloud solutions. We provide cloud migration, infrastructure as code, DevOps automation, and 24/7 support.'
    },
    {
      title: 'AI Services',
      path: '/ai-services',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80&fm=webp',
      description: 'Transform your business with intelligent AI solutions. We build custom AI systems for sales automation, predictive analytics, NLP, and machine learning.'
    },
    {
      title: 'Staffing Solutions',
      path: '/staffing-solutions',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80&fm=webp',
      description: 'Find the right talent to drive your success. We connect businesses with top-tier professionals through comprehensive staffing solutions.'
    }
  ];

  return (
    <section className="services-cards">
      <div className="services-cards-container">
        <div className="services-cards-header" ref={headerRef}>
          <div className="services-cards-badge" data-reveal>
            <span className="services-cards-badge-icon">◆</span>
            <span>Our Services</span>
          </div>
          <h2 className="services-cards-title" data-reveal>Your Needs, Our Expertise</h2>
          <p className="services-cards-description" data-reveal>
            Your Vision, Our Expertise — Together, we bring ideas to life with tailored solutions that deliver real results. Let's build something amazing.
          </p>
        </div>

        <div className="services-cards-grid">
          {services.map((service, index) => (
            <Link key={index} to={service.path} className="services-card">
              <div className="services-card-inner">
                <div className="services-card-front">
                  <div className="services-card-image-wrapper">
                    <img src={service.image} alt={service.title} className="services-card-image" loading="lazy" />
                  </div>
                  <h3 className="services-card-title">{service.title}</h3>
                </div>
                <div className="services-card-back">
                  <div className="services-card-back-image" style={{ backgroundImage: `url(${service.image})` }}>
                    <div className="services-card-back-overlay"></div>
                    <div className="services-card-back-content">
                      <h3 className="services-card-back-title">{service.title}</h3>
                      <p className="services-card-back-description">{service.description}</p>
                      <div className="services-card-back-arrow">
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

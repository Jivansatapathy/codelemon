/* Digital Reach Service Page - Professional lead-generating page with Lottie animations */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';
import { getProjectsByService } from '../firebase/projectsService';
import { useLottiePlayerScript } from '../hooks/useLottiePlayerScript';

const DigitalReach = () => {
  const lottieContainerRef = useRef(null);

  useLottiePlayerScript();

  const fallbackProjects = [
    {
      name: 'SEO Campaign Success',
      description: 'Increased organic traffic by 300% and improved search rankings for competitive keywords.',
      tags: ['SEO', 'Content Marketing', 'Link Building', 'Analytics'],
      image: 'https://images.unsplash.com/photo-1432882742826-0ad1c9e8e4d4?w=800&h=600&fit=crop'
    },
    {
      name: 'Social Media Growth',
      description: 'Grew social media following by 500% and increased engagement rates across all platforms.',
      tags: ['Social Media', 'Content Strategy', 'Community Management', 'Influencer Marketing'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop'
    },
    {
      name: 'PPC Campaign Optimization',
      description: 'Reduced cost-per-acquisition by 40% while increasing conversion rates and ROI.',
      tags: ['Google Ads', 'Facebook Ads', 'Analytics', 'Conversion Optimization'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
    },
    {
      name: 'Content Marketing Strategy',
      description: 'Developed content strategy that generated 10,000+ monthly visitors and 200+ leads.',
      tags: ['Content Strategy', 'Blog Writing', 'Email Marketing', 'Marketing Automation'],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop'
    },
    {
      name: 'Brand Awareness Campaign',
      description: 'Increased brand recognition by 250% through multi-channel marketing campaigns.',
      tags: ['Brand Strategy', 'PR', 'Influencer Marketing', 'Event Marketing'],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop'
    },
    {
      name: 'Email Marketing Success',
      description: 'Achieved 25% open rates and 5% click-through rates with personalized email campaigns.',
      tags: ['Email Marketing', 'Marketing Automation', 'A/B Testing', 'CRM Integration'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop'
    }
  ];

  const SERVICE_SLUG = 'digital-reach';
  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    let cancelled = false;
    getProjectsByService(SERVICE_SLUG)
      .then((data) => {
        if (cancelled || !data.length) return;
        setProjects(data);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const features = [
    {
      icon: 'fas fa-search',
      title: 'SEO Optimization',
      description: 'Improve your search engine rankings and drive organic traffic with proven SEO strategies.'
    },
    {
      icon: 'fas fa-share-alt',
      title: 'Social Media Marketing',
      description: 'Build your brand presence and engage audiences across all major social media platforms.'
    },
    {
      icon: 'fas fa-bullhorn',
      title: 'PPC Advertising',
      description: 'Maximize ROI with targeted pay-per-click campaigns on Google, Facebook, and LinkedIn.'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Marketing',
      description: 'Nurture leads and drive conversions with personalized, automated email campaigns.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Analytics & Reporting',
      description: 'Track performance with comprehensive analytics and data-driven insights.'
    },
    {
      icon: 'fas fa-users',
      title: 'Content Marketing',
      description: 'Create valuable content that attracts, engages, and converts your target audience.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Strategy Development',
      description: 'We analyze your market, competitors, and goals to create a comprehensive digital marketing strategy.'
    },
    {
      step: '02',
      title: 'Campaign Planning',
      description: 'We design multi-channel campaigns tailored to your audience and business objectives.'
    },
    {
      step: '03',
      title: 'Execution & Optimization',
      description: 'We launch campaigns, monitor performance, and continuously optimize for better results.'
    },
    {
      step: '04',
      title: 'Growth & Scaling',
      description: 'We scale successful campaigns and expand your digital reach across new channels and markets.'
    }
  ];

  const technologies = [
    { name: 'Google Analytics', icon: 'https://cdn.simpleicons.org/googleanalytics' },
    { name: 'Google Ads', icon: 'https://cdn.simpleicons.org/googleads' },
    { name: 'Facebook', icon: 'https://cdn.simpleicons.org/facebook' },
    { name: 'LinkedIn', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/linkedin/linkedin-original.svg' },
    { name: 'HubSpot', icon: 'https://cdn.simpleicons.org/hubspot' },
    { name: 'Mailchimp', icon: 'https://cdn.simpleicons.org/mailchimp' }
  ];
  const technologiesLoop = [...technologies, ...technologies];

  return (
    <div className="web-development-page">
      <section className="web-dev-hero">
        <DotGrid
          dotSize={4}
          gap={25}
          baseColor="#E5E5E5"
          activeColor="#A0A0A0"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
        <div className="container">
          <div className="web-dev-hero-content">
            <div className="web-dev-hero-text">
              <div className="web-dev-badge">
                <span className="web-dev-badge-icon">◆</span>
                <span>Digital Reach</span>
              </div>
              <h1 className="web-dev-title">
                Expand Your Digital Presence And
                <span className="web-dev-title-accent"> Reach More Customers</span>
              </h1>
              <p className="web-dev-description">
                Drive growth with comprehensive digital marketing strategies that increase visibility, engage audiences, and convert leads into loyal customers.
              </p>
              <div className="web-dev-cta-buttons">
                <Link to="/contact" className="web-dev-btn web-dev-btn--primary">
                  Get Started Today
                </Link>
                <Link to="/case-studies" className="web-dev-btn web-dev-btn--secondary">
                  View Our Work
                </Link>
              </div>
              <div className="web-dev-stats">
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">500+</span>
                  <span className="web-dev-stat-label">Campaigns Managed</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">300%</span>
                  <span className="web-dev-stat-label">Avg. Traffic Growth</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">5X</span>
                  <span className="web-dev-stat-label">ROI Improvement</span>
                </div>
              </div>
            </div>
            <div className="web-dev-hero-animation" ref={lottieContainerRef}>
              <lottie-player
                src="/Lottie/PFDIGITAL.json"
                background="transparent"
                speed="1"
                style={{ width: '100%', height: '100%' }}
                loop
                autoplay
              ></lottie-player>
            </div>
          </div>
        </div>
      </section>

      <section className="web-dev-features">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Why Choose Our Digital Marketing Services?</h2>
            <p className="web-dev-section-description">
              We combine data-driven strategies with creative execution to deliver marketing campaigns that drive real results.
            </p>
          </div>
          <div className="web-dev-features-grid">
            {features.map((feature, index) => (
              <div key={index} className="web-dev-feature-card">
                <div className="web-dev-feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3 className="web-dev-feature-title">{feature.title}</h3>
                <p className="web-dev-feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="web-dev-process">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Process</span>
            </div>
            <h2 className="web-dev-section-title">How We Expand Your Digital Reach</h2>
            <p className="web-dev-section-description">
              A proven methodology that ensures quality, transparency, and successful campaign delivery.
            </p>
          </div>
          <div className="web-dev-process-timeline">
            {process.map((item, index) => (
              <div key={index} className="web-dev-process-step">
                <div className="web-dev-process-step-number">{item.step}</div>
                <div className="web-dev-process-step-content">
                  <h3 className="web-dev-process-step-title">{item.title}</h3>
                  <p className="web-dev-process-step-description">{item.description}</p>
                </div>
                {index < process.length - 1 && <div className="web-dev-process-connector"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="web-dev-technologies">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Platforms & Tools We Use</h2>
            <p className="web-dev-section-description">
              We leverage industry-leading marketing platforms and analytics tools to maximize your digital reach.
            </p>
          </div>
          <div className="web-dev-tech-scroll-wrapper">
            <div className="web-dev-tech-grid">
              {technologiesLoop.map((tech, index) => (
                <div key={index} className="web-dev-tech-item">
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="web-dev-tech-icon"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <span className="web-dev-tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="web-dev-projects">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Work</span>
            </div>
            <h2 className="web-dev-section-title">Featured Projects</h2>
            <p className="web-dev-section-description">
              Explore some of our successful digital marketing campaigns that have transformed businesses.
            </p>
          </div>
          <div className="web-dev-projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="web-dev-project-card" tabIndex={0}>
                <div className="web-dev-project-card-image-wrap">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="web-dev-project-card-image"
                    loading="lazy"
                  />
                  <div className="web-dev-project-card-overlay">
                    <p className="web-dev-project-card-description">{project.description}</p>
                    <div className="web-dev-project-tech-tags">
                      {project.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="web-dev-project-tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="web-dev-project-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Project <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="web-dev-project-card-name">{project.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="service" />
    </div>
  );
};

export default DigitalReach;


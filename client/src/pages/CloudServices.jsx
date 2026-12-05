/* Cloud Services Page - recovered from the live site, built on the shared service-page template */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import DotGrid from '../components/DotGrid';
import './WebDevelopment.css';
import { getProjectsByService } from '../firebase/projectsService';
import { useLottiePlayerScript } from '../hooks/useLottiePlayerScript';

const CloudServices = () => {
  const lottieContainerRef = useRef(null);

  useLottiePlayerScript();

  const fallbackProjects = [
    {
      name: 'Enterprise AWS Cloud Migration',
      description: 'A comprehensive cloud migration project that seamlessly moved enterprise infrastructure to AWS with zero downtime, featuring auto-scaling, load balancing, and disaster recovery. Achieved 40% cost reduction with 99.9% uptime.',
      tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Cloud Migration'],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop'
    },
    {
      name: 'Multi-Cloud Hybrid Architecture',
      description: 'A sophisticated hybrid cloud solution leveraging AWS, Azure, and GCP for optimal performance and cost efficiency, with seamless data synchronization and automated failover.',
      tags: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Multi-Cloud'],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop'
    },
    {
      name: 'Cloud-Native Microservices Platform',
      description: 'A modern microservices architecture deployed on cloud infrastructure with auto-scaling, handling millions of requests daily. Achieved 10x performance improvement and 60% cost reduction.',
      tags: ['Docker', 'Kubernetes', 'AWS', 'Node.js', 'Microservices'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
    },
    {
      name: 'DevOps CI/CD Pipeline Implementation',
      description: 'A complete CI/CD pipeline with automated testing, deployment, and monitoring, including blue-green deployments and rollback capabilities. Reduced deployment time from days to minutes.',
      tags: ['Jenkins', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'],
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop'
    },
    {
      name: 'Cloud Security & Compliance Framework',
      description: 'A comprehensive cloud security framework with zero-trust architecture, multi-factor authentication, and automated compliance reporting for GDPR, HIPAA, and SOC 2.',
      tags: ['AWS', 'Security', 'Compliance', 'Monitoring', 'Encryption'],
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop'
    },
    {
      name: 'Serverless Application Architecture',
      description: 'A cost-effective serverless solution using AWS Lambda and API Gateway for scalable applications, achieving 70% cost reduction versus traditional server-based architecture.',
      tags: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudFront', 'Serverless'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop'
    }
  ];

  const SERVICE_SLUG = 'cloud-services';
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
    { icon: 'fas fa-cloud', title: 'Cloud Migration & Strategy', description: 'Seamless migration to cloud platforms with minimal downtime and optimized cost structures.' },
    { icon: 'fas fa-server', title: 'Infrastructure as Code', description: 'Automated infrastructure provisioning and management using modern IaC tools for consistency and reliability.' },
    { icon: 'fas fa-shield-alt', title: 'Cloud Security & Compliance', description: 'Enterprise-grade security measures, compliance frameworks, and continuous monitoring for your cloud infrastructure.' },
    { icon: 'fas fa-chart-line', title: 'Cost Optimization', description: 'Strategic cloud resource management to reduce costs while maintaining performance and scalability.' },
    { icon: 'fas fa-sync-alt', title: 'DevOps & CI/CD', description: 'Automated deployment pipelines, containerization, and infrastructure automation for faster delivery.' },
    { icon: 'fas fa-headset', title: '24/7 Cloud Support', description: 'Round-the-clock monitoring, support, and maintenance to ensure your cloud infrastructure runs smoothly.' }
  ];

  const process = [
    { step: '01', title: 'Cloud Assessment', description: 'We analyze your current infrastructure, identify migration opportunities, and create a comprehensive cloud strategy.' },
    { step: '02', title: 'Architecture Design', description: 'We design scalable, secure, and cost-effective cloud architectures tailored to your business needs.' },
    { step: '03', title: 'Migration & Deployment', description: 'We execute the migration with minimal disruption, ensuring data integrity and system availability.' },
    { step: '04', title: 'Optimization & Support', description: 'We continuously monitor, optimize, and support your cloud infrastructure for peak performance and cost efficiency.' }
  ];

  const technologies = [
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/amazonwebservices/amazonwebservices-original.svg' },
    { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' },
    { name: 'Kubernetes', icon: 'https://cdn.simpleicons.org/kubernetes' },
    { name: 'Azure', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/azure/azure-original.svg' },
    { name: 'GCP', icon: 'https://cdn.simpleicons.org/googlecloud' },
    { name: 'Terraform', icon: 'https://cdn.simpleicons.org/terraform' }
  ];
  const technologiesLoop = [...technologies, ...technologies];

  return (
    <div className="web-development-page">
      {/* Hero Section */}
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
                <span>Cloud Services</span>
              </div>
              <h1 className="web-dev-title">
                Accelerate Your Business With
                <span className="web-dev-title-accent"> Cloud Solutions</span>
              </h1>
              <p className="web-dev-description">
                Transform your infrastructure with scalable cloud services that reduce costs,
                improve performance, and enable rapid innovation.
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
                  <span className="web-dev-stat-number">200+</span>
                  <span className="web-dev-stat-label">Cloud Migrations</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">99.9%</span>
                  <span className="web-dev-stat-label">Uptime SLA</span>
                </div>
                <div className="web-dev-stat">
                  <span className="web-dev-stat-number">-40%</span>
                  <span className="web-dev-stat-label">Avg. Cost Reduction</span>
                </div>
              </div>
            </div>
            <div className="web-dev-hero-animation" ref={lottieContainerRef}>
              <lottie-player
                src="/Lottie/Sync%20Data.json"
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

      {/* Features Section */}
      <section className="web-dev-features">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Why Choose Our Cloud Services?</h2>
            <p className="web-dev-section-description">
              We provide comprehensive cloud solutions that help businesses scale, optimize costs,
              and accelerate digital transformation.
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

      {/* Process Section */}
      <section className="web-dev-process">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Process</span>
            </div>
            <h2 className="web-dev-section-title">How We Deliver Cloud Solutions</h2>
            <p className="web-dev-section-description">
              A proven methodology that ensures successful cloud adoption, migration, and optimization.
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

      {/* Technologies Section */}
      <section className="web-dev-technologies">
        <div className="container">
          <div className="web-dev-section-header">
            <h2 className="web-dev-section-title">Cloud Platforms & Tools We Use</h2>
            <p className="web-dev-section-description">
              We work with leading cloud platforms and modern DevOps tools to deliver robust solutions.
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

      {/* Projects Section */}
      <section className="web-dev-projects">
        <div className="container">
          <div className="web-dev-section-header">
            <div className="web-dev-badge">
              <span className="web-dev-badge-icon">◆</span>
              <span>Our Work</span>
            </div>
            <h2 className="web-dev-section-title">Featured Cloud Projects</h2>
            <p className="web-dev-section-description">
              Explore some of our successful cloud implementations that have transformed businesses.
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

export default CloudServices;

/* Case Studies Page - Editorial showcase of client success stories */
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import './CaseStudies.css';

const CaseStudies = () => {
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [counters, setCounters] = useState({});
  const [filter, setFilter] = useState('All');
  const statsRef = useRef(null);

  const caseStudies = [
    {
      id: 1,
      client: 'Fashion Retail Co.',
      title: 'E-Commerce Platform Transformation',
      category: 'Ecommerce Development',
      industry: 'Retail & Fashion',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      challenge: 'Outdated platform struggling with high traffic and poor conversion rates',
      solution: 'Built a modern, scalable e-commerce platform with advanced features',
      results: {
        revenue: '+250%',
        traffic: '+180%',
        conversion: '+45%',
        loadTime: '-60%'
      },
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      duration: '6 months',
      team: '8 members'
    },
    {
      id: 2,
      client: 'Tech Solutions Inc.',
      title: 'Enterprise Analytics Dashboard',
      category: 'Web Development',
      industry: 'Technology',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      challenge: 'Lack of real-time insights and data visualization capabilities',
      solution: 'Developed comprehensive analytics platform with ML-powered insights',
      results: {
        users: '+500%',
        engagement: '+320%',
        retention: '+85%',
        efficiency: '+70%'
      },
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Chart.js', 'Python'],
      duration: '4 months',
      team: '6 members'
    },
    {
      id: 3,
      client: 'Finance First Bank',
      title: 'Mobile Banking App Revolution',
      category: 'App Development',
      industry: 'Banking & Finance',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
      challenge: 'Legacy banking system with poor mobile experience and security concerns',
      solution: 'Created secure, feature-rich mobile banking app with biometric authentication',
      results: {
        downloads: '2M+',
        rating: '4.8★',
        transactions: '+400%',
        security: '100%'
      },
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Biometric API'],
      duration: '8 months',
      team: '10 members'
    },
    {
      id: 4,
      client: 'Data Insights Corp.',
      title: 'AI-Powered Analytics Platform',
      category: 'Software Development & Data AI',
      industry: 'Data Analytics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      challenge: 'Manual data processing and lack of predictive capabilities',
      solution: 'Built AI-driven analytics platform with machine learning models',
      results: {
        accuracy: '95%',
        insights: '+600%',
        efficiency: '+70%',
        cost: '-40%'
      },
      technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Apache Spark'],
      duration: '7 months',
      team: '9 members'
    },
    {
      id: 5,
      client: 'MedCare Systems',
      title: 'Healthcare Portal & Telemedicine',
      category: 'Web Development',
      industry: 'Healthcare',
      image: '/Image/healthcare.png',
      challenge: 'Inefficient patient management and limited telemedicine capabilities',
      solution: 'Developed HIPAA-compliant healthcare portal with telemedicine features',
      results: {
        patients: '+300%',
        satisfaction: '98%',
        efficiency: '+55%',
        waitTime: '-65%'
      },
      technologies: ['Vue.js', 'Python', 'Django', 'AWS', 'WebRTC'],
      duration: '9 months',
      team: '12 members'
    }
  ];

  const stats = [
    { number: 150, suffix: '+', label: 'Case studies' },
    { number: 98, suffix: '%', label: 'Success rate' },
    { number: 500, suffix: '+', label: 'Happy clients' },
    { number: 50, suffix: '+', label: 'Industries served' }
  ];

  const categories = useMemo(() => ['All', ...new Set(caseStudies.map((s) => s.category))], []);
  const visible = filter === 'All' ? caseStudies : caseStudies.filter((s) => s.category === filter);
  const [lead, ...rest] = visible;

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return undefined;
    let timers = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setStatsAnimated(true);
      stats.forEach((stat, index) => {
        const steps = 60;
        let current = 0;
        const timer = setInterval(() => {
          current += stat.number / steps;
          if (current >= stat.number) {
            setCounters((prev) => ({ ...prev, [index]: stat.number }));
            clearInterval(timer);
          } else {
            setCounters((prev) => ({ ...prev, [index]: Math.floor(current) }));
          }
        }, 2000 / steps);
        timers.push(timer);
      });
    }, { threshold: 0.3 });
    observer.observe(node);
    return () => { observer.disconnect(); timers.forEach(clearInterval); };
  }, []);

  const resultsOf = (study, count) => Object.entries(study.results).slice(0, count);

  return (
    <div className="cs-page">
      <section className="cs-hero">
        <div className="cs-wrap">
          <p className="cs-eyebrow">Case studies</p>
          <h1 className="cs-title">Real results from <em>real clients.</em></h1>
          <p className="cs-lead">
            How we helped businesses across industries grow faster, work smarter and
            exceed their goals with the right technology.
          </p>
        </div>
      </section>

      <section className="cs-stats" ref={statsRef} aria-label="Highlights">
        <div className="cs-wrap">
          <dl className="cs-stats-grid">
            {stats.map((stat, index) => (
              <div key={stat.label} className="cs-stat">
                <dt>{stat.label}</dt>
                <dd>{statsAnimated ? (counters[index] ?? 0) : 0}{stat.suffix}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="cs-main">
        <div className="cs-wrap">
          <div className="cs-filters" role="group" aria-label="Filter by service">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cs-chip${filter === cat ? ' is-active' : ''}`}
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {lead && (
            <Link to={`/case-study/${lead.id}`} className="cs-feature">
              <div className="cs-feature-media">
                <img src={lead.image} alt={lead.title} loading="eager" />
              </div>
              <div className="cs-feature-body">
                <p className="cs-meta">{lead.category} · {lead.industry}</p>
                <h2>{lead.title}</h2>
                <p className="cs-client">{lead.client}</p>
                <p className="cs-text">{lead.challenge}</p>
                <ul className="cs-results">
                  {resultsOf(lead, 4).map(([key, value]) => (
                    <li key={key}><strong>{value}</strong><span>{key}</span></li>
                  ))}
                </ul>
                <span className="cs-more">Read case study <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="cs-grid">
              {rest.map((study) => (
                <Link key={study.id} to={`/case-study/${study.id}`} className="cs-card">
                  <div className="cs-card-media">
                    <img src={study.image} alt={study.title} loading="lazy" />
                  </div>
                  <div className="cs-card-body">
                    <p className="cs-meta">{study.category}</p>
                    <h3>{study.title}</h3>
                    <p className="cs-client">{study.client} · {study.industry}</p>
                    <ul className="cs-results cs-results--small">
                      {resultsOf(study, 2).map(([key, value]) => (
                        <li key={key}><strong>{value}</strong><span>{key}</span></li>
                      ))}
                    </ul>
                    <span className="cs-more">Read case study <span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {visible.length === 0 && <p className="cs-empty">No case studies in this category yet.</p>}
        </div>
      </section>

      <CTASection variant="service" />
    </div>
  );
};

export default CaseStudies;

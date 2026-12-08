/* Case Study Detail Page - Editorial write-up of a single case study */
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import { useSeo } from '../components/Seo';
import './CaseStudyDetail.css';

const CaseStudyDetail = () => {
  const { id } = useParams();

  // Case studies data (in a real app, this would come from an API)
  const caseStudies = {
    1: {
      id: 1,
      client: 'Fashion Retail Co.',
      title: 'E-Commerce Platform Transformation',
      category: 'Ecommerce Development',
      industry: 'Retail & Fashion',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
      challenge: {
        title: 'The Challenge',
        description: 'Fashion Retail Co. was struggling with an outdated e-commerce platform that couldn\'t handle their growing traffic. The platform had poor performance, low conversion rates, and limited scalability. They needed a modern solution that could support their business growth and provide an exceptional shopping experience.',
        points: [
          'Legacy platform unable to handle peak traffic loads',
          'Poor mobile experience leading to high bounce rates',
          'Limited payment options and checkout friction',
          'No real-time inventory management',
          'Inefficient order processing and fulfillment'
        ]
      },
      solution: {
        title: 'Our Solution',
        description: 'We developed a comprehensive e-commerce platform from the ground up, focusing on performance, user experience, and scalability. The solution included advanced features like real-time inventory tracking, multiple payment gateways, personalized recommendations, and a mobile-first design approach.',
        features: [
          'Modern, responsive design with mobile-first approach',
          'Advanced payment integration with multiple gateways',
          'Real-time inventory management system',
          'AI-powered product recommendations',
          'Seamless checkout process with one-click ordering',
          'Comprehensive admin dashboard for inventory and order management',
          'Integration with shipping providers for automated fulfillment',
          'Advanced analytics and reporting capabilities'
        ],
        process: [
          {
            phase: 'Discovery & Planning',
            description: 'Conducted comprehensive analysis of business requirements, user behavior, and technical constraints. Created detailed project roadmap and architecture design.'
          },
          {
            phase: 'Design & Development',
            description: 'Developed custom UI/UX designs focusing on conversion optimization. Built scalable backend infrastructure and integrated third-party services.'
          },
          {
            phase: 'Testing & Optimization',
            description: 'Rigorous testing across devices and browsers. Performance optimization and security audits. User acceptance testing with key stakeholders.'
          },
          {
            phase: 'Launch & Support',
            description: 'Phased rollout with monitoring and support. Continuous optimization based on user feedback and analytics data.'
          }
        ]
      },
      results: {
        title: 'Results & Impact',
        description: 'The new platform delivered exceptional results, transforming Fashion Retail Co.\'s online business and setting new benchmarks for performance and growth.',
        metrics: {
          revenue: { value: '+250%', description: 'Increase in online revenue within first year' },
          traffic: { value: '+180%', description: 'Growth in website traffic and user engagement' },
          conversion: { value: '+45%', description: 'Improvement in conversion rate' },
          loadTime: { value: '-60%', description: 'Reduction in page load time' },
          mobile: { value: '+320%', description: 'Increase in mobile sales' },
          satisfaction: { value: '4.9★', description: 'Average customer rating' }
        },
        impact: [
          'Achieved 250% revenue growth within the first year of launch',
          'Reduced cart abandonment rate by 40% through improved checkout flow',
          'Increased mobile sales by 320% with mobile-first design approach',
          'Improved customer satisfaction scores to 4.9/5 stars',
          'Enabled expansion into new markets with scalable infrastructure',
          'Reduced operational costs by 35% through automation'
        ]
      },
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS', 'Redis', 'Elasticsearch'],
      duration: '6 months',
      team: '8 members',
      testimonial: {
        quote: 'Code Lemon Tech transformed our online business. The new platform not only handles our traffic seamlessly but has also significantly improved our conversion rates and customer satisfaction.',
        author: 'Sarah Johnson',
        role: 'CEO, Fashion Retail Co.'
      }
    },
    2: {
      id: 2,
      client: 'Tech Solutions Inc.',
      title: 'Enterprise Analytics Dashboard',
      category: 'Web Development',
      industry: 'Technology',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop',
      challenge: {
        title: 'The Challenge',
        description: 'Tech Solutions Inc. needed a comprehensive analytics platform to make data-driven decisions. Their existing system lacked real-time insights, proper visualization, and predictive capabilities.',
        points: [
          'No real-time data processing and visualization',
          'Limited ability to generate actionable insights',
          'Poor user experience with complex interfaces',
          'Lack of predictive analytics capabilities',
          'Inability to handle large datasets efficiently'
        ]
      },
      solution: {
        title: 'Our Solution',
        description: 'We built an enterprise-grade analytics dashboard with real-time data processing, advanced visualizations, and machine learning-powered insights.',
        features: [
          'Real-time data processing and visualization',
          'Interactive dashboards with customizable widgets',
          'Machine learning models for predictive analytics',
          'Advanced filtering and drill-down capabilities',
          'Automated report generation and scheduling',
          'Multi-user access with role-based permissions',
          'API integration with multiple data sources',
          'Mobile-responsive design for on-the-go access'
        ],
        process: [
          {
            phase: 'Requirements Analysis',
            description: 'Gathered requirements from stakeholders, analyzed data sources, and defined key performance indicators.'
          },
          {
            phase: 'Architecture Design',
            description: 'Designed scalable architecture with microservices, data pipelines, and real-time processing capabilities.'
          },
          {
            phase: 'Development & Integration',
            description: 'Developed frontend dashboards and backend services. Integrated with existing systems and data sources.'
          },
          {
            phase: 'Deployment & Training',
            description: 'Deployed to production with comprehensive user training and documentation.'
          }
        ]
      },
      results: {
        title: 'Results & Impact',
        description: 'The analytics platform revolutionized how Tech Solutions Inc. makes decisions, providing unprecedented visibility into their operations.',
        metrics: {
          users: { value: '+500%', description: 'Increase in active users' },
          engagement: { value: '+320%', description: 'Improvement in user engagement' },
          retention: { value: '+85%', description: 'Increase in user retention rate' },
          efficiency: { value: '+70%', description: 'Improvement in decision-making efficiency' },
          insights: { value: '+600%', description: 'Increase in actionable insights generated' },
          time: { value: '-50%', description: 'Reduction in time to generate reports' }
        },
        impact: [
          'Enabled data-driven decision making across all departments',
          'Reduced time to generate reports by 50%',
          'Increased user adoption by 500% within 6 months',
          'Improved operational efficiency by 70%',
          'Generated 600% more actionable insights',
          'Achieved 85% user retention rate'
        ]
      },
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Chart.js', 'Python', 'TensorFlow', 'Docker'],
      duration: '4 months',
      team: '6 members',
      testimonial: {
        quote: 'The analytics platform has transformed how we operate. We now have real-time insights that help us make better decisions faster.',
        author: 'Michael Chen',
        role: 'CTO, Tech Solutions Inc.'
      }
    },
    3: {
      id: 3,
      client: 'Finance First Bank',
      title: 'Mobile Banking App Revolution',
      category: 'App Development',
      industry: 'Banking & Finance',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=600&fit=crop',
      challenge: {
        title: 'The Challenge',
        description: 'Finance First Bank needed to modernize their mobile banking experience to compete with fintech companies and meet customer expectations for convenience and security.',
        points: [
          'Outdated mobile app with poor user experience',
          'Security concerns with legacy authentication',
          'Limited features compared to competitors',
          'Slow transaction processing',
          'Poor customer satisfaction ratings'
        ]
      },
      solution: {
        title: 'Our Solution',
        description: 'We developed a secure, feature-rich mobile banking app with biometric authentication, real-time transactions, and modern UX design.',
        features: [
          'Biometric authentication (Face ID, Touch ID, Fingerprint)',
          'Real-time transaction processing and notifications',
          'Bill payment and money transfer capabilities',
          'Investment portfolio tracking and management',
          'Card management and controls',
          'Budget tracking and financial insights',
          'Secure messaging with customer support',
          'Multi-currency support for international transactions'
        ],
        process: [
          {
            phase: 'Security Assessment',
            description: 'Conducted comprehensive security audit and compliance review. Designed security architecture meeting banking standards.'
          },
          {
            phase: 'Design & Development',
            description: 'Created intuitive UX design focusing on security and ease of use. Developed native mobile app with secure backend.'
          },
          {
            phase: 'Testing & Compliance',
            description: 'Rigorous security testing, penetration testing, and compliance verification. User acceptance testing with focus groups.'
          },
          {
            phase: 'Launch & Support',
            description: 'Phased rollout with monitoring and 24/7 support. Continuous security updates and feature enhancements.'
          }
        ]
      },
      results: {
        title: 'Results & Impact',
        description: 'The new mobile banking app transformed Finance First Bank\'s digital presence, significantly improving customer satisfaction and engagement.',
        metrics: {
          downloads: { value: '2M+', description: 'Total app downloads' },
          rating: { value: '4.8★', description: 'Average app store rating' },
          transactions: { value: '+400%', description: 'Increase in mobile transactions' },
          security: { value: '100%', description: 'Zero security incidents' },
          satisfaction: { value: '92%', description: 'Customer satisfaction score' },
          retention: { value: '+85%', description: 'Increase in user retention' }
        },
        impact: [
          'Achieved 2M+ downloads within first year',
          'Maintained 4.8-star rating across app stores',
          'Increased mobile transactions by 400%',
          'Zero security incidents since launch',
          'Improved customer satisfaction to 92%',
          'Increased user retention by 85%'
        ]
      },
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Biometric API', 'Stripe', 'AWS'],
      duration: '8 months',
      team: '10 members',
      testimonial: {
        quote: 'The new mobile banking app has exceeded our expectations. Our customers love the security features and ease of use, and we\'ve seen tremendous growth in mobile transactions.',
        author: 'David Martinez',
        role: 'Head of Digital Banking, Finance First Bank'
      }
    },
    4: {
      id: 4,
      client: 'Data Insights Corp.',
      title: 'AI-Powered Analytics Platform',
      category: 'Software Development & Data AI',
      industry: 'Data Analytics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop',
      challenge: {
        title: 'The Challenge',
        description: 'Data Insights Corp. needed to process massive amounts of data and generate actionable insights. Their manual processes were time-consuming and error-prone.',
        points: [
          'Manual data processing taking weeks',
          'Lack of predictive analytics capabilities',
          'Inability to handle big data volumes',
          'Limited insights and reporting capabilities',
          'High operational costs'
        ]
      },
      solution: {
        title: 'Our Solution',
        description: 'We built an AI-powered analytics platform with machine learning models, automated data processing, and advanced visualization capabilities.',
        features: [
          'Machine learning models for predictive analytics',
          'Automated data processing pipelines',
          'Real-time data ingestion and processing',
          'Advanced visualization and dashboards',
          'Natural language query interface',
          'Automated anomaly detection',
          'Custom ML model training and deployment',
          'Scalable cloud infrastructure'
        ],
        process: [
          {
            phase: 'Data Analysis',
            description: 'Analyzed data sources, volumes, and processing requirements. Designed data architecture and ML pipeline.'
          },
          {
            phase: 'ML Model Development',
            description: 'Developed and trained machine learning models for various use cases. Optimized models for accuracy and performance.'
          },
          {
            phase: 'Platform Development',
            description: 'Built analytics platform with real-time processing, visualization, and user interface.'
          },
          {
            phase: 'Deployment & Optimization',
            description: 'Deployed to production with monitoring and continuous model optimization based on feedback.'
          }
        ]
      },
      results: {
        title: 'Results & Impact',
        description: 'The AI-powered platform transformed Data Insights Corp.\'s ability to process data and generate insights, dramatically improving efficiency and accuracy.',
        metrics: {
          accuracy: { value: '95%', description: 'ML model prediction accuracy' },
          insights: { value: '+600%', description: 'Increase in actionable insights' },
          efficiency: { value: '+70%', description: 'Improvement in processing efficiency' },
          cost: { value: '-40%', description: 'Reduction in operational costs' },
          speed: { value: '10x', description: 'Faster data processing' },
          satisfaction: { value: '96%', description: 'Client satisfaction score' }
        },
        impact: [
          'Achieved 95% accuracy in predictive analytics',
          'Generated 600% more actionable insights',
          'Improved processing efficiency by 70%',
          'Reduced operational costs by 40%',
          'Processed data 10x faster than before',
          'Achieved 96% client satisfaction'
        ]
      },
      technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Apache Spark', 'Kafka', 'AWS'],
      duration: '7 months',
      team: '9 members',
      testimonial: {
        quote: 'The AI platform has revolutionized our data processing capabilities. We can now generate insights in minutes that previously took weeks, and the accuracy is outstanding.',
        author: 'Dr. Emily Watson',
        role: 'Chief Data Officer, Data Insights Corp.'
      }
    },
    5: {
      id: 5,
      client: 'MedCare Systems',
      title: 'Healthcare Portal & Telemedicine',
      category: 'Web Development',
      industry: 'Healthcare',
      image: '/Image/healthcare.png',
      challenge: {
        title: 'The Challenge',
        description: 'MedCare Systems needed a modern healthcare portal with telemedicine capabilities to improve patient access and streamline operations.',
        points: [
          'Inefficient patient management system',
          'Limited telemedicine capabilities',
          'Poor patient experience',
          'HIPAA compliance concerns',
          'Long wait times for appointments'
        ]
      },
      solution: {
        title: 'Our Solution',
        description: 'We developed a HIPAA-compliant healthcare portal with telemedicine features, patient management, and streamlined workflows.',
        features: [
          'HIPAA-compliant patient portal',
          'Secure video consultations',
          'Online appointment scheduling',
          'Electronic health records (EHR) integration',
          'Prescription management and e-prescriptions',
          'Secure messaging between patients and providers',
          'Billing and insurance management',
          'Mobile-responsive design'
        ],
        process: [
          {
            phase: 'Compliance & Security',
            description: 'Conducted HIPAA compliance review and security assessment. Designed architecture meeting healthcare regulations.'
          },
          {
            phase: 'Design & Development',
            description: 'Developed user-friendly interface for patients and providers. Built secure backend with EHR integration.'
          },
          {
            phase: 'Testing & Certification',
            description: 'Comprehensive security testing, HIPAA compliance verification, and user acceptance testing.'
          },
          {
            phase: 'Launch & Training',
            description: 'Phased rollout with staff training and patient onboarding. Ongoing support and compliance monitoring.'
          }
        ]
      },
      results: {
        title: 'Results & Impact',
        description: 'The healthcare portal transformed MedCare Systems\' patient care delivery, significantly improving access and satisfaction.',
        metrics: {
          patients: { value: '+300%', description: 'Increase in active patients' },
          satisfaction: { value: '98%', description: 'Patient satisfaction score' },
          efficiency: { value: '+55%', description: 'Improvement in operational efficiency' },
          waitTime: { value: '-65%', description: 'Reduction in appointment wait times' },
          telemedicine: { value: '+500%', description: 'Increase in telemedicine consultations' },
          compliance: { value: '100%', description: 'HIPAA compliance maintained' }
        },
        impact: [
          'Increased active patients by 300%',
          'Achieved 98% patient satisfaction score',
          'Improved operational efficiency by 55%',
          'Reduced appointment wait times by 65%',
          'Increased telemedicine consultations by 500%',
          'Maintained 100% HIPAA compliance'
        ]
      },
      technologies: ['Vue.js', 'Python', 'Django', 'AWS', 'WebRTC', 'HL7', 'FHIR'],
      duration: '9 months',
      team: '12 members',
      testimonial: {
        quote: 'The healthcare portal has transformed how we deliver care. Our patients love the convenience, and we\'ve significantly improved our efficiency while maintaining the highest security standards.',
        author: 'Dr. James Anderson',
        role: 'Chief Medical Officer, MedCare Systems'
      }
    }
  };

  const study = caseStudies[id];
  const ids = Object.keys(caseStudies).map(Number);
  const next = study ? caseStudies[ids[(ids.indexOf(study.id) + 1) % ids.length]] : null;
  const label = (key) => key.replace(/([A-Z])/g, ' $1').toLowerCase();

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  useSeo(study ? {
    title: `${study.title} | Case Study | Code Lemon Technologies`,
    description: study.challenge.description.slice(0, 155).replace(/\s+\S*$/, '…'),
    label: study.title,
    image: study.image,
  } : { noindex: true, title: 'Case Study Not Found | Code Lemon Technologies' });

  if (!study) {
    return (
      <div className="csd-page">
        <section className="csd-hero">
          <div className="csd-wrap">
            <h1 className="csd-title">Case study not found</h1>
            <Link to="/case-studies" className="csd-back">← Back to case studies</Link>
          </div>
        </section>
      </div>
    );
  }

  const metrics = Object.entries(study.results.metrics).slice(0, 3);

  return (
    <div className="csd-page">
      <section className="csd-hero">
        <div className="csd-wrap">
          <Link to="/case-studies" className="csd-back">← All case studies</Link>
          <p className="csd-eyebrow">{study.category}</p>
          <h1 className="csd-title">{study.title}</h1>
          <p className="csd-lead">{study.client} · {study.industry}</p>
        </div>
      </section>

      <div className="csd-wrap">
        <figure className="csd-cover">
          <img src={study.image} alt={study.title} />
        </figure>
        <dl className="csd-facts">
          <div><dt>Client</dt><dd>{study.client}</dd></div>
          <div><dt>Industry</dt><dd>{study.industry}</dd></div>
          <div><dt>Duration</dt><dd>{study.duration}</dd></div>
          <div><dt>Team</dt><dd>{study.team}</dd></div>
        </dl>
      </div>

      <section className="csd-section">
        <div className="csd-wrap csd-split">
          <div>
            <p className="csd-kicker">01 — Challenge</p>
            <h2>{study.challenge.title}</h2>
          </div>
          <div>
            <p className="csd-body">{study.challenge.description}</p>
            <ul className="csd-list">
              {study.challenge.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="csd-section csd-section--tone">
        <div className="csd-wrap csd-split">
          <div>
            <p className="csd-kicker">02 — Solution</p>
            <h2>{study.solution.title}</h2>
          </div>
          <div>
            <p className="csd-body">{study.solution.description}</p>
            <ul className="csd-features">
              {study.solution.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        </div>
        <div className="csd-wrap">
          <h3 className="csd-subhead">How we worked</h3>
          <ol className="csd-steps">
            {study.solution.process.map((step, index) => (
              <li key={step.phase}>
                <span className="csd-step-num">{String(index + 1).padStart(2, '0')}</span>
                <h4>{step.phase}</h4>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="csd-section csd-results">
        <div className="csd-wrap">
          <p className="csd-kicker">03 — Results</p>
          <h2>{study.results.title}</h2>
          <p className="csd-body csd-body--wide">{study.results.description}</p>
          <ul className="csd-metrics">
            {metrics.map(([key, metric]) => (
              <li key={key}>
                <strong>{metric.value}</strong>
                <span className="csd-metric-label">{label(key)}</span>
                <span className="csd-metric-desc">{metric.description}</span>
              </li>
            ))}
          </ul>
          <ul className="csd-impact">
            {study.results.impact.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="csd-section csd-stack">
        <div className="csd-wrap">
          <div className="csd-stack-head">
            <div>
              <p className="csd-kicker">04 — Stack</p>
              <h2>Built with</h2>
            </div>
            <p className="csd-stack-count">{study.technologies.length} technologies</p>
          </div>
          <ul className="csd-stack-grid">
            {study.technologies.map((tech, index) => (
              <li key={tech}>
                <span className="csd-stack-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="csd-stack-name">{tech}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="csd-section csd-quote-section">
        <div className="csd-wrap">
          <blockquote className="csd-quote">
            <p>“{study.testimonial.quote}”</p>
            <footer><strong>{study.testimonial.author}</strong><span>{study.testimonial.role}</span></footer>
          </blockquote>
        </div>
      </section>

      {next && next.id !== study.id && (
        <section className="csd-next">
          <div className="csd-wrap">
            <Link to={`/case-study/${next.id}`} className="csd-next-link">
              <span className="csd-kicker">Next case study</span>
              <span className="csd-next-title">{next.title} <span aria-hidden="true">→</span></span>
              <span className="csd-next-meta">{next.client} · {next.category}</span>
            </Link>
          </div>
        </section>
      )}

      <CTASection variant="service" />
    </div>
  );
};

export default CaseStudyDetail;

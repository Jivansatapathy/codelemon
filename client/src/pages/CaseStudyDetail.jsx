/* Case Study Detail Page - Comprehensive documentation of a single case study */
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import CTASection from '../components/CTASection';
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
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=600&fit=crop',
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

  if (!study) {
    return (
      <div className="case-study-detail">
        <div className="container">
          <h1>Case Study Not Found</h1>
          <Link to="/case-studies">Back to Case Studies</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="case-study-detail">
      {/* Hero Section */}
      <section className="case-study-hero">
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
          <div className="case-study-hero-content">
            <Link to="/case-studies" className="case-study-back-link">
              <i className="fas fa-arrow-left"></i> Back to Case Studies
            </Link>
            <div className="case-study-badge">
              <span className="case-study-badge-icon">◆</span>
              <span>{study.category}</span>
            </div>
            <h1 className="case-study-hero-title">{study.title}</h1>
            <p className="case-study-hero-client">{study.client}</p>
            <p className="case-study-hero-industry">{study.industry}</p>
            <div className="case-study-hero-image">
              <img src={study.image} alt={study.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="case-study-overview">
        <div className="container">
          <div className="case-study-overview-grid">
            <div className="case-study-overview-item">
              <div className="case-study-overview-label">Duration</div>
              <div className="case-study-overview-value">{study.duration}</div>
            </div>
            <div className="case-study-overview-item">
              <div className="case-study-overview-label">Team Size</div>
              <div className="case-study-overview-value">{study.team}</div>
            </div>
            <div className="case-study-overview-item">
              <div className="case-study-overview-label">Industry</div>
              <div className="case-study-overview-value">{study.industry}</div>
            </div>
            <div className="case-study-overview-item">
              <div className="case-study-overview-label">Technologies</div>
              <div className="case-study-overview-value">{study.technologies.length} Technologies</div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="case-study-section case-study-challenge">
        <div className="container">
          <h2 className="case-study-section-title">{study.challenge.title}</h2>
          <p className="case-study-section-description">{study.challenge.description}</p>
          <ul className="case-study-points">
            {study.challenge.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Solution Section */}
      <section className="case-study-section case-study-solution">
        <div className="container">
          <h2 className="case-study-section-title">{study.solution.title}</h2>
          <p className="case-study-section-description">{study.solution.description}</p>
          <div className="case-study-features">
            <h3 className="case-study-features-title">Key Features</h3>
            <div className="case-study-features-grid">
              {study.solution.features.map((feature, index) => (
                <div key={index} className="case-study-feature-item">
                  <i className="fas fa-check-circle"></i>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="case-study-process">
            <h3 className="case-study-process-title">Our Process</h3>
            <div className="case-study-process-timeline">
              {study.solution.process.map((step, index) => (
                <div key={index} className="case-study-process-step">
                  <div className="case-study-process-number">{index + 1}</div>
                  <div className="case-study-process-content">
                    <h4 className="case-study-process-phase">{step.phase}</h4>
                    <p className="case-study-process-description">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="case-study-section case-study-results">
        <div className="container">
          <h2 className="case-study-section-title">{study.results.title}</h2>
          <p className="case-study-section-description">{study.results.description}</p>
          <div className="case-study-metrics">
            {Object.entries(study.results.metrics).map(([key, metric], index) => (
              <div key={index} className="case-study-metric-card">
                <div className="case-study-metric-value">{metric.value}</div>
                <div className="case-study-metric-label">{key}</div>
                <div className="case-study-metric-description">{metric.description}</div>
              </div>
            ))}
          </div>
          <div className="case-study-impact">
            <h3 className="case-study-impact-title">Key Impact</h3>
            <ul className="case-study-impact-list">
              {study.results.impact.map((impact, index) => (
                <li key={index}>
                  <i className="fas fa-check"></i>
                  {impact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="case-study-section case-study-technologies">
        <div className="container">
          <h2 className="case-study-section-title">Technologies Used</h2>
          <div className="case-study-tech-grid">
            {study.technologies.map((tech, index) => (
              <div key={index} className="case-study-tech-item">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="case-study-section case-study-testimonial">
        <div className="container">
          <div className="case-study-testimonial-card">
            <div className="case-study-testimonial-quote">
              <i className="fas fa-quote-left"></i>
              <p>{study.testimonial.quote}</p>
            </div>
            <div className="case-study-testimonial-author">
              <div className="case-study-testimonial-name">{study.testimonial.author}</div>
              <div className="case-study-testimonial-role">{study.testimonial.role}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default CaseStudyDetail;


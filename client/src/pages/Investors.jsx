/* Investors Page - Designed to attract investors and partners */
import React, { useState, useEffect, useRef } from 'react';
import { submitContact } from '../utils/api';
import { createInquiry } from '../firebase/inquiriesService';
import { sendInquiryNotification } from '../utils/emailNotify';
import DotGrid from '../components/DotGrid';
import CTASection from '../components/CTASection';
import './Investors.css';

const Investors = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    investmentAmount: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [visibleElements, setVisibleElements] = useState({});
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [counters, setCounters] = useState({});
  const formRef = useRef(null);
  const statsRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const combinedMessage = `Investment Amount: ${formData.investmentAmount}\nCompany: ${formData.company}\n\n${formData.message}`;

    // Each channel below is independent - one failing must never block the others
    // or stop the user from seeing a successful submission.
    try {
      await createInquiry({ ...formData, subject: 'Investment Inquiry', type: 'investor' });
    } catch {
      // Firebase may not be configured yet
    }

    try {
      await sendInquiryNotification({
        formType: 'Investor Inquiry',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: 'Investment Inquiry',
        message: combinedMessage,
      });
    } catch {
      // EmailJS may not be configured yet
    }

    try {
      await submitContact({ ...formData, subject: 'Investment Inquiry', message: combinedMessage });
    } catch {
      // Legacy backend SMTP may not be configured
    }

    setSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      investmentAmount: '',
      message: '',
    });
    setLoading(false);
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    // Stats animation observer
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            setStatsAnimated(true);
            
            const statsData = [
              { number: 500 },
              { number: 150 },
              { number: 98 },
              { number: 45 }
            ];
            
            statsData.forEach((stat, index) => {
              const duration = 2500;
              const startTime = Date.now();
              const startValue = 0;
              const endValue = stat.number;
              
              const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
              
              const animate = () => {
                const now = Date.now();
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutCubic(progress);
                const current = Math.floor(startValue + (endValue - startValue) * easedProgress);
                
                setCounters(prev => ({ ...prev, [index]: current }));
                
                if (progress < 1) {
                  requestAnimationFrame(animate);
                } else {
                  setCounters(prev => ({ ...prev, [index]: endValue }));
                }
              };
              
              setTimeout(() => {
                requestAnimationFrame(animate);
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    // General animations observer
    const animationObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elementId = entry.target.getAttribute('data-animate-id');
            if (elementId) {
              setVisibleElements(prev => ({ ...prev, [elementId]: true }));
            }
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    if (statsRef.current) {
      statsObserver.observe(statsRef.current);
    }

    setTimeout(() => {
      const animatedElements = document.querySelectorAll('[data-animate-id]');
      animatedElements.forEach(el => animationObserver.observe(el));
    }, 100);

    return () => {
      if (statsRef.current) {
        statsObserver.unobserve(statsRef.current);
      }
      const animatedElements = document.querySelectorAll('[data-animate-id]');
      animatedElements.forEach(el => animationObserver.unobserve(el));
    };
  }, [statsAnimated]);

  return (
    <div className="investors-page">
      {/* Hero Section */}
      <section className="investors-hero">
        <DotGrid
          dotSize={4} gap={25} baseColor="#E5E5E5" activeColor="#A0A0A0"
          proximity={120} shockRadius={250} shockStrength={5} resistance={750} returnDuration={1.5}
        />
        <div className="container">
          <div className="investors-hero-content">
            <div 
              className={`investors-badge ${visibleElements.heroBadge ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroBadge"
            >
              <span className="investors-badge-icon">◆</span>
              <span>Investment Opportunity</span>
            </div>
            <h1 
              className={`investors-hero-title ${visibleElements.heroTitle ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroTitle"
            >
              Invest in the Future of
              <span className="investors-hero-title-accent"> Technology Innovation</span>
            </h1>
            <p 
              className={`investors-hero-description ${visibleElements.heroDesc ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroDesc"
            >
              Scaling the fastest-growing technology solutions provider in the global market. 
              Join us in transforming businesses through cutting-edge innovation and strategic growth.
            </p>
            <div 
              className={`investors-hero-cta ${visibleElements.heroCta ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="heroCta"
            >
              <button onClick={scrollToForm} className="investors-hero-btn investors-hero-btn--primary">
                Request Investor Deck
                <i className="fas fa-download"></i>
              </button>
              <button onClick={scrollToForm} className="investors-hero-btn investors-hero-btn--secondary">
                Schedule a Meeting
                <i className="fas fa-calendar-alt"></i>
              </button>
              <button onClick={scrollToForm} className="investors-hero-btn investors-hero-btn--tertiary">
                Get Investment Details
                <i className="fas fa-info-circle"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="investors-stats" ref={statsRef}>
        <div className="container">
          <div className="investors-stats-grid">
            <div className="investors-stat-card">
              <div className="investors-stat-icon">
                <i className="fas fa-project-diagram"></i>
              </div>
              <div className="investors-stat-content">
                <div className={`investors-stat-number ${statsAnimated ? 'animate' : ''}`}>
                  {counters[0] !== undefined ? counters[0] : 0}+
                </div>
                <div className="investors-stat-label">Projects Delivered</div>
              </div>
            </div>

            <div className="investors-stat-card">
              <div className="investors-stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="investors-stat-content">
                <div className={`investors-stat-number ${statsAnimated ? 'animate' : ''}`}>
                  {counters[1] !== undefined ? counters[1] : 0}+
                </div>
                <div className="investors-stat-label">Happy Clients</div>
              </div>
            </div>

            <div className="investors-stat-card">
              <div className="investors-stat-icon">
                <i className="fas fa-star"></i>
              </div>
              <div className="investors-stat-content">
                <div className={`investors-stat-number ${statsAnimated ? 'animate' : ''}`}>
                  {counters[2] !== undefined ? counters[2] : 0}%
                </div>
                <div className="investors-stat-label">Client Satisfaction</div>
              </div>
            </div>

            <div className="investors-stat-card">
              <div className="investors-stat-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="investors-stat-content">
                <div className={`investors-stat-number ${statsAnimated ? 'animate' : ''}`}>
                  {counters[3] !== undefined ? counters[3] : 0}%
                </div>
                <div className="investors-stat-label">Year-over-Year Growth</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Opportunity Section */}
      <section className="investors-opportunity">
        <div className="container">
          <div 
            className={`investors-opportunity-header ${visibleElements.opportunityHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="opportunityHeader"
          >
            <div className="investors-opportunity-badge">
              <span className="investors-opportunity-badge-icon">◆</span>
              <span>The Opportunity</span>
            </div>
            <h2 className="investors-opportunity-title">
              A Massive Market Gap
              <span className="investors-opportunity-title-accent"> Waiting to Be Filled</span>
            </h2>
            <div className="investors-opportunity-content">
              <div className="investors-opportunity-text">
                <p className="investors-opportunity-statement">
                  Over <strong>$50B is lost annually</strong> due to inefficient digital transformation and outdated technology infrastructure. 
                  Our platform streamlines business operations with AI-powered solutions, cutting operational costs by up to <strong>30%</strong> 
                  and accelerating time-to-market by <strong>40%</strong>.
                </p>
                <div className="investors-opportunity-stats">
                  <div className="investors-opportunity-stat">
                    <div className="investors-opportunity-stat-number">$50B+</div>
                    <div className="investors-opportunity-stat-label">Annual Market Loss</div>
                  </div>
                  <div className="investors-opportunity-stat">
                    <div className="investors-opportunity-stat-number">30%</div>
                    <div className="investors-opportunity-stat-label">Cost Reduction</div>
                  </div>
                  <div className="investors-opportunity-stat">
                    <div className="investors-opportunity-stat-number">40%</div>
                    <div className="investors-opportunity-stat-label">Faster Deployment</div>
                  </div>
                </div>
              </div>
              <div className="investors-opportunity-visual">
                <div className="investors-opportunity-chart">
                  <div className="chart-bar chart-bar-1" style={{ height: '100%' }}></div>
                  <div className="chart-bar chart-bar-2" style={{ height: '75%' }}></div>
                  <div className="chart-bar chart-bar-3" style={{ height: '50%' }}></div>
                  <div className="chart-bar chart-bar-4" style={{ height: '30%' }}></div>
                </div>
                <p className="chart-label">Market Opportunity Growth</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Solution Section */}
      <section className="investors-solution">
        <div className="container">
          <div 
            className={`investors-solution-header ${visibleElements.solutionHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="solutionHeader"
          >
            <div className="investors-solution-badge">
              <span className="investors-solution-badge-icon">◆</span>
              <span>Your Solution</span>
            </div>
            <h2 className="investors-solution-title">
              Transforming Businesses Through
              <span className="investors-solution-title-accent"> Innovation</span>
            </h2>
          </div>

          <div className="investors-solution-content">
            <div 
              className={`investors-solution-text ${visibleElements.solutionText ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="solutionText"
            >
              <p className="investors-solution-description">
                Code Lemon Technologies delivers cutting-edge software solutions, AI-powered platforms, and digital transformation 
                services that help businesses scale efficiently and stay competitive in today's fast-paced market.
              </p>
              <h3 className="investors-solution-subtitle">Key Differentiators</h3>
              <ul className="investors-solution-features">
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span><strong>Proprietary AI Technology:</strong> Advanced machine learning algorithms that adapt and learn from business patterns</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span><strong>Strategic Market Timing:</strong> Entering the market at the peak of digital transformation demand</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span><strong>Proven Scalability:</strong> Architecture designed to handle enterprise-level growth</span>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span><strong>Expert Team:</strong> 50+ professionals with deep industry expertise and track record</span>
                </li>
              </ul>
            </div>
            <div 
              className={`investors-solution-visual ${visibleElements.solutionVisual ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="solutionVisual"
            >
              <div className="investors-solution-image">
                <i className="fas fa-rocket"></i>
                <div className="solution-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traction & Achievements Section */}
      <section className="investors-traction">
        <div className="container">
          <div 
            className={`investors-traction-header ${visibleElements.tractionHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="tractionHeader"
          >
            <div className="investors-traction-badge">
              <span className="investors-traction-badge-icon">◆</span>
              <span>Traction & Achievements</span>
            </div>
            <h2 className="investors-traction-title">
              Real Results,
              <span className="investors-traction-title-accent"> Proven Success</span>
            </h2>
            <p className="investors-traction-description">
              Our momentum speaks for itself. Here's what we've achieved and where we're heading.
            </p>
          </div>

          <div className="investors-traction-grid">
            <div 
              className={`investors-traction-card ${visibleElements.traction1 ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="traction1"
            >
              <div className="investors-traction-icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <div className="investors-traction-number">$1.2M</div>
              <div className="investors-traction-label">ARR with 200+ Paying Clients</div>
            </div>

            <div 
              className={`investors-traction-card ${visibleElements.traction2 ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="traction2"
            >
              <div className="investors-traction-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="investors-traction-number">300%</div>
              <div className="investors-traction-label">Year-over-Year Revenue Growth</div>
            </div>

            <div 
              className={`investors-traction-card ${visibleElements.traction3 ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="traction3"
            >
              <div className="investors-traction-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <div className="investors-traction-number">3</div>
              <div className="investors-traction-label">Major Enterprise Partnerships</div>
            </div>

            <div 
              className={`investors-traction-card ${visibleElements.traction4 ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="traction4"
            >
              <div className="investors-traction-icon">
                <i className="fas fa-newspaper"></i>
              </div>
              <div className="investors-traction-number">Featured</div>
              <div className="investors-traction-label">Forbes, TechCrunch, Business Insider</div>
            </div>
          </div>

          <div className="investors-traction-logos">
            <div className="investors-traction-logo-item">Forbes</div>
            <div className="investors-traction-logo-item">TechCrunch</div>
            <div className="investors-traction-logo-item">Business Insider</div>
            <div className="investors-traction-logo-item">The Wall Street Journal</div>
          </div>
        </div>
      </section>

      {/* Market Potential Section */}
      <section className="investors-market">
        <div className="container">
          <div 
            className={`investors-market-header ${visibleElements.marketHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="marketHeader"
          >
            <div className="investors-market-badge">
              <span className="investors-market-badge-icon">◆</span>
              <span>Market Potential</span>
            </div>
            <h2 className="investors-market-title">
              Massive Addressable Market
              <span className="investors-market-title-accent"> with Exponential Growth</span>
            </h2>
            <p className="investors-market-description">
              The digital transformation market is projected to reach <strong>$220B by 2030</strong>, 
              growing at a CAGR of <strong>18.5%</strong> according to industry reports.
            </p>
          </div>

          <div className="investors-market-content">
            <div 
              className={`investors-market-chart ${visibleElements.marketChart ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="marketChart"
            >
              <div className="market-chart-container">
                <div className="market-segment market-tam">
                  <div className="market-segment-bar" style={{ width: '100%', height: '100%' }}>
                    <div className="market-segment-label">TAM: $220B</div>
                  </div>
                </div>
                <div className="market-segment market-sam">
                  <div className="market-segment-bar" style={{ width: '60%', height: '100%' }}>
                    <div className="market-segment-label">SAM: $132B</div>
                  </div>
                </div>
                <div className="market-segment market-som">
                  <div className="market-segment-bar" style={{ width: '25%', height: '100%' }}>
                    <div className="market-segment-label">SOM: $55B</div>
                  </div>
                </div>
              </div>
              <div className="market-chart-legend">
                <div className="legend-item">
                  <div className="legend-color legend-tam"></div>
                  <span>Total Addressable Market (TAM)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color legend-sam"></div>
                  <span>Serviceable Addressable Market (SAM)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color legend-som"></div>
                  <span>Serviceable Obtainable Market (SOM)</span>
                </div>
              </div>
            </div>
            <div 
              className={`investors-market-info ${visibleElements.marketInfo ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="marketInfo"
            >
              <h3 className="investors-market-subtitle">Market Growth Drivers</h3>
              <ul className="investors-market-drivers">
                <li>
                  <i className="fas fa-check"></i>
                  <span>Increasing demand for AI and automation solutions</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Rapid digital transformation across industries</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Cloud adoption accelerating globally</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Growing need for scalable technology infrastructure</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Overview Section */}
      <section className="investors-financial">
        <div className="container">
          <div 
            className={`investors-financial-header ${visibleElements.financialHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="financialHeader"
          >
            <div className="investors-financial-badge">
              <span className="investors-financial-badge-icon">◆</span>
              <span>Financial Overview</span>
            </div>
            <h2 className="investors-financial-title">
              Strong Growth Trajectory
              <span className="investors-financial-title-accent"> and Clear Path Forward</span>
            </h2>
          </div>

          <div className="investors-financial-content">
            <div 
              className={`investors-financial-stats ${visibleElements.financialStats ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="financialStats"
            >
              <div className="investors-financial-stat">
                <div className="investors-financial-stat-label">Current ARR</div>
                <div className="investors-financial-stat-value">$1.2M</div>
                <div className="investors-financial-stat-growth">+300% YoY</div>
              </div>
              <div className="investors-financial-stat">
                <div className="investors-financial-stat-label">Projected ARR (12 months)</div>
                <div className="investors-financial-stat-value">$4.5M</div>
                <div className="investors-financial-stat-growth">+275% Growth</div>
              </div>
              <div className="investors-financial-stat">
                <div className="investors-financial-stat-label">Current Round</div>
                <div className="investors-financial-stat-value">$3M Seed</div>
                <div className="investors-financial-stat-growth">Open for Investment</div>
              </div>
            </div>

            <div 
              className={`investors-financial-details ${visibleElements.financialDetails ? 'fade-up-visible' : 'fade-up-hidden'}`}
              data-animate-id="financialDetails"
            >
              <h3 className="investors-financial-subtitle">Use of Funds</h3>
              <ul className="investors-financial-uses">
                <li>
                  <i className="fas fa-map-marked-alt"></i>
                  <span>Expand into 3 new geographic regions</span>
                </li>
                <li>
                  <i className="fas fa-code"></i>
                  <span>Accelerate technology development and R&D</span>
                </li>
                <li>
                  <i className="fas fa-users"></i>
                  <span>Scale sales and marketing teams</span>
                </li>
                <li>
                  <i className="fas fa-bullhorn"></i>
                  <span>Increase market presence and brand awareness</span>
                </li>
              </ul>
              <div className="investors-financial-note">
                <p>
                  <strong>Currently raising $3M Seed</strong> to expand into 3 new regions and accelerate tech development. 
                  Join us in scaling the future of technology solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials / Endorsements Section */}
      <section className="investors-testimonials">
        <div className="container">
          <div 
            className={`investors-testimonials-header ${visibleElements.testimonialsHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="testimonialsHeader"
          >
            <div className="investors-testimonials-badge">
              <span className="investors-testimonials-badge-icon">◆</span>
              <span>Testimonials & Endorsements</span>
            </div>
            <h2 className="investors-testimonials-title">
              Trusted by Industry Leaders
              <span className="investors-testimonials-title-accent"> and Valued Partners</span>
            </h2>
          </div>

          <div className="investors-testimonials-grid">
            {[
              {
                quote: "Their platform has transformed our logistics efficiency — we saved 25% in operational costs in Q1 alone. Code Lemon Technologies is a game-changer.",
                author: "Sarah Johnson",
                role: "CEO, FreightCo",
                company: "Enterprise Client"
              },
              {
                quote: "As an early investor, I've been impressed by their execution and growth trajectory. The team's ability to deliver results consistently is remarkable.",
                author: "Michael Chen",
                role: "Partner, TechVentures",
                company: "Early Investor"
              },
              {
                quote: "Working with Code Lemon has been exceptional. Their AI solutions have streamlined our operations and significantly improved our bottom line.",
                author: "David Martinez",
                role: "CTO, Global Logistics Inc.",
                company: "Enterprise Client"
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className={`investors-testimonial-card ${visibleElements[`testimonial${index}`] ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id={`testimonial${index}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="investors-testimonial-quote">
                  <i className="fas fa-quote-left"></i>
                  <p>"{testimonial.quote}"</p>
                </div>
                <div className="investors-testimonial-author">
                  <div className="investors-testimonial-author-info">
                    <div className="investors-testimonial-author-name">{testimonial.author}</div>
                    <div className="investors-testimonial-author-role">{testimonial.role}</div>
                    <div className="investors-testimonial-company">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Invest Section */}
      <section className="investors-why">
        <div className="container">
          <div 
            className={`investors-why-header ${visibleElements.whyHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="whyHeader"
          >
            <div className="investors-why-badge">
              <span className="investors-why-badge-icon">◆</span>
              <span>Why Invest with Us</span>
            </div>
            <h2 className="investors-why-title">
              A Proven Track Record of
              <span className="investors-why-title-accent"> Success and Growth</span>
            </h2>
            <p className="investors-why-description">
              We've built a strong foundation and are positioned for exponential growth. 
              Here's why investing in Code Lemon Technologies is a smart decision.
            </p>
          </div>

          <div className="investors-why-grid">
            {[
              {
                icon: 'fas fa-rocket',
                title: 'Rapid Growth',
                description: 'Consistent year-over-year growth with expanding market presence and increasing revenue streams.'
              },
              {
                icon: 'fas fa-users-cog',
                title: 'Expert Team',
                description: 'A talented team of 50+ professionals with deep expertise in cutting-edge technologies and innovation.'
              },
              {
                icon: 'fas fa-globe',
                title: 'Global Reach',
                description: 'Serving clients across 15+ countries with a proven ability to scale operations internationally.'
              },
              {
                icon: 'fas fa-lightbulb',
                title: 'Innovation Focus',
                description: 'Leading the industry with AI, cloud solutions, and next-generation technology implementations.'
              },
              {
                icon: 'fas fa-shield-alt',
                title: 'Strong Foundation',
                description: 'Established in 2022 with solid financials, proven business model, and sustainable growth trajectory.'
              },
              {
                icon: 'fas fa-handshake',
                title: 'Partnership Ready',
                description: 'Proven track record of successful partnerships and strategic alliances with industry leaders.'
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`investors-why-card ${visibleElements[`why${index}`] ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id={`why${index}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="investors-why-card-icon">
                  <i className={item.icon}></i>
                </div>
                <h3 className="investors-why-card-title">{item.title}</h3>
                <p className="investors-why-card-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunities Section */}
      <section className="investors-opportunities">
        <div className="container">
          <div 
            className={`investors-opportunities-header ${visibleElements.oppHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="oppHeader"
          >
            <div className="investors-opportunities-badge">
              <span className="investors-opportunities-badge-icon">◆</span>
              <span>Investment Opportunities</span>
            </div>
            <h2 className="investors-opportunities-title">
              Multiple Ways to
              <span className="investors-opportunities-title-accent"> Partner with Us</span>
            </h2>
          </div>

          <div className="investors-opportunities-grid">
            {[
              {
                icon: 'fas fa-dollar-sign',
                title: 'Equity Investment',
                description: 'Join us as a shareholder and benefit from our growth trajectory. We offer flexible investment terms and strategic involvement opportunities.',
                features: ['Flexible investment amounts', 'Strategic board involvement', 'Equity participation', 'Growth potential']
              },
              {
                icon: 'fas fa-handshake',
                title: 'Strategic Partnership',
                description: 'Form strategic alliances to expand market reach, share resources, and create mutually beneficial business opportunities.',
                features: ['Joint ventures', 'Technology sharing', 'Market expansion', 'Resource collaboration']
              },
              {
                icon: 'fas fa-chart-pie',
                title: 'Revenue Sharing',
                description: 'Partner with us through revenue-sharing models that align interests and create win-win scenarios for all parties.',
                features: ['Performance-based returns', 'Aligned interests', 'Scalable model', 'Transparent reporting']
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`investors-opportunity-card ${visibleElements[`opp${index}`] ? 'fade-up-visible' : 'fade-up-hidden'}`}
                data-animate-id={`opp${index}`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="investors-opportunity-icon">
                  <i className={item.icon}></i>
                </div>
                <h3 className="investors-opportunity-title">{item.title}</h3>
                <p className="investors-opportunity-description">{item.description}</p>
                <ul className="investors-opportunity-features">
                  {item.features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check-circle"></i>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Form Section */}
      <section className="investors-form-section" ref={formRef}>
        <div className="container">
          <div 
            className={`investors-form-header ${visibleElements.formHeader ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="formHeader"
          >
            <div className="investors-form-badge">
              <span className="investors-form-badge-icon">◆</span>
              <span>Get Started</span>
            </div>
            <h2 className="investors-form-title">
              Ready to Invest or Partner?
              <span className="investors-form-title-accent"> Let's Talk</span>
            </h2>
            <p className="investors-form-subtitle">
              Fill out the form below and our team will get back to you within 24 hours to discuss 
              investment opportunities and partnership possibilities.
            </p>
          </div>

          <div 
            className={`investors-form-wrapper ${visibleElements.formWrapper ? 'fade-up-visible' : 'fade-up-hidden'}`}
            data-animate-id="formWrapper"
          >
            {success && (
              <div className="investors-message investors-message--success">
                <i className="fas fa-check-circle"></i>
                <span>Thank you for your interest! We'll get back to you within 24 hours to discuss investment opportunities.</span>
              </div>
            )}

            {error && (
              <div className="investors-message investors-message--error">
                <i className="fas fa-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            )}

            <form className="investors-form" onSubmit={handleSubmit}>
              <div className="investors-form-row">
                <div className="investors-form-group">
                  <label htmlFor="name">
                    <i className="fas fa-user"></i>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="investors-form-group">
                  <label htmlFor="email">
                    <i className="fas fa-envelope"></i>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                  />
                </div>
              </div>

              <div className="investors-form-row">
                <div className="investors-form-group">
                  <label htmlFor="phone">
                    <i className="fas fa-phone"></i>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="investors-form-group">
                  <label htmlFor="company">
                    <i className="fas fa-building"></i>
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your company name"
                  />
                </div>
              </div>

              <div className="investors-form-group">
                <label htmlFor="investmentAmount">
                  <i className="fas fa-dollar-sign"></i>
                  Investment Amount / Partnership Type
                </label>
                <select
                  id="investmentAmount"
                  name="investmentAmount"
                  value={formData.investmentAmount}
                  onChange={handleChange}
                  className="investors-form-select"
                >
                  <option value="">Select an option</option>
                  <option value="Under $100K">Under $100K</option>
                  <option value="$100K - $500K">$100K - $500K</option>
                  <option value="$500K - $1M">$500K - $1M</option>
                  <option value="$1M - $5M">$1M - $5M</option>
                  <option value="Over $5M">Over $5M</option>
                  <option value="Strategic Partnership">Strategic Partnership</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="investors-form-group">
                <label htmlFor="message">
                  <i className="fas fa-comment-alt"></i>
                  Tell Us About Your Interest
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your investment goals, partnership interests, or any questions you have..."
                />
              </div>

              <button
                type="submit"
                className="investors-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Investment Inquiry</span>
                    <i className="fas fa-arrow-right"></i>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Investors;


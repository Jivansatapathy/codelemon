/* Working Process Section component - Displays 3-step working process with scroll animations */
import React, { useEffect, useRef } from 'react';
import './WorkingProcessSection.css';

const WorkingProcessSection = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        } else {
          entry.target.classList.remove('animate');
        }
      });
    }, observerOptions);

    // Observe all cards
    cardsRef.current.forEach((card) => {
      if (card) {
        observer.observe(card);
      }
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) {
          observer.unobserve(card);
        }
      });
    };
  }, []);

  return (
    <>
      {/* Working Process Section - Desktop Only */}
      <section className="working-process desktop-only">
        <div className="working-process-container">
          <div className="working-process-content">
            <div className="working-process-badge">
              <span className="working-process-badge-icon">◆</span>
              <span>Working Process</span>
            </div>
            <h2 className="working-process-title">
              Explore Our 3 Step Working Process
            </h2>
            <div className="working-process-cta">
              <button className="working-process-button" onClick={() => window.location.href = '/contact'}>Start Projects</button>
            </div>
          </div>
          
          <div className="working-process-cards">
            <div 
              className="process-card"
              ref={(el) => (cardsRef.current[0] = el)}
            >
              <div className="process-card-number">01</div>
              <div className="process-card-icon-wrap">
                <img src="/Image/icon5.svg" alt="Discovery Icon" className="process-card-icon" />
              </div>
              <h3 className="process-card-title">Discovery & Strategy</h3>
              <p className="process-card-description">
                We start by understanding your vision, goals, and target audience to create a comprehensive strategy that aligns with your business objectives.
              </p>
            </div>
            
            <div 
              className="process-card"
              ref={(el) => (cardsRef.current[1] = el)}
            >
              <div className="process-card-number">02</div>
              <div className="process-card-icon-wrap">
                <img src="/Image/icon6.svg" alt="Design Icon" className="process-card-icon" />
              </div>
              <h3 className="process-card-title">Design & Development</h3>
              <p className="process-card-description">
                Our team creates stunning designs and develops robust solutions using cutting-edge technologies to bring your vision to life.
              </p>
            </div>
            
            <div 
              className="process-card"
              ref={(el) => (cardsRef.current[2] = el)}
            >
              <div className="process-card-number">03</div>
              <div className="process-card-icon-wrap">
                <img src="/Image/icon7.svg" alt="Launch Icon" className="process-card-icon" />
              </div>
              <h3 className="process-card-title">Launch & Optimize</h3>
              <p className="process-card-description">
                We launch your project with precision and continuously optimize performance to ensure maximum impact and success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Working Process Section - Mobile/Tablet Only */}
      <section className="working-process-mobile">
        <div className="working-process-mobile-container">
          <div className="working-process-mobile-content">
            <div className="working-process-badge">
              <span className="working-process-badge-icon">◆</span>
              <span>Working Process</span>
            </div>
            <h2 className="working-process-title">
              Explore Our 3 Step Working Process
            </h2>
            <div className="working-process-cta">
              <button className="working-process-button" onClick={() => window.location.href = '/contact'}>Start Projects</button>
            </div>
          </div>
          
          <div className="working-process-mobile-cards">
            <div className="process-card">
              <div className="process-card-number">01</div>
              <div className="process-card-icon-wrap">
                <img src="/Image/icon5.svg" alt="Discovery Icon" className="process-card-icon" />
              </div>
              <h3 className="process-card-title">Discovery & Strategy</h3>
              <p className="process-card-description">
                We start by understanding your vision, goals, and target audience to create a comprehensive strategy that aligns with your business objectives.
              </p>
            </div>
            
            <div className="process-card">
              <div className="process-card-number">02</div>
              <div className="process-card-icon-wrap">
                <img src="/Image/icon6.svg" alt="Design Icon" className="process-card-icon" />
              </div>
              <h3 className="process-card-title">Design & Development</h3>
              <p className="process-card-description">
                Our team creates stunning designs and develops robust solutions using cutting-edge technologies to bring your vision to life.
              </p>
            </div>
            
            <div className="process-card">
              <div className="process-card-number">03</div>
              <div className="process-card-icon-wrap">
                <img src="/Image/icon7.svg" alt="Launch Icon" className="process-card-icon" />
              </div>
              <h3 className="process-card-title">Launch & Optimize</h3>
              <p className="process-card-description">
                We launch your project with precision and continuously optimize performance to ensure maximum impact and success.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WorkingProcessSection;



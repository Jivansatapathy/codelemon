/* Stats Section component - Displays company statistics with cards and descriptive text */
import React, { useState, useEffect, useRef } from 'react';
import './StatsSection.css';

const StatsSection = () => {
  const [counters, setCounters] = useState([0, 0, 0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [visibleElements, setVisibleElements] = useState(new Set());
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const contentRef = useRef(null);

  const statsData = [
    { number: 2022, suffix: '', description: 'A National Award-Winning Company', isYear: true },
    { number: 1500, suffix: '+', description: 'Clients Worldwide' },
    { number: 750, suffix: '+', description: 'Professionals' },
    { number: 98.5, suffix: '%', description: 'Retention Rate', isDecimal: true },
    { number: 8000, suffix: '+', description: 'Projects Executed' },
    { number: 4, suffix: '', description: 'Location Presence' },
  ];

  useEffect(() => {
    const animateCounters = () => {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      statsData.forEach((stat, index) => {
        const targetValue = stat.number;
        const increment = targetValue / steps;
        let currentStep = 0;

        const timer = setInterval(() => {
          currentStep++;
          const currentValue = Math.min(increment * currentStep, targetValue);

          setCounters((prev) => {
            const newCounters = [...prev];
            newCounters[index] = currentValue;
            return newCounters;
          });

          if (currentStep >= steps) {
            clearInterval(timer);
            // Ensure final value is exact
            setCounters((prev) => {
              const newCounters = [...prev];
              newCounters[index] = targetValue;
              return newCounters;
            });
          }
        }, stepDuration);
      });
    };

    // Observer for section visibility (triggers counter animation)
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );

    // Observer for individual elements (triggers fade-up animations)
    const elementObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const elementId = entry.target.getAttribute('data-animate-id');
          if (entry.isIntersecting) {
            if (elementId) {
              setVisibleElements((prev) => new Set([...prev, elementId]));
            }
          } else {
            // Remove from visible set when out of view to allow re-animation
            setVisibleElements((prev) => {
              const newSet = new Set(prev);
              newSet.delete(elementId);
              return newSet;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      sectionObserver.observe(sectionRef.current);
    }

    // Use setTimeout to ensure refs are set after render
    const timeoutId = setTimeout(() => {
      // Observe all cards
      cardRefs.current.forEach((ref) => {
        if (ref) {
          elementObserver.observe(ref);
        }
      });

      // Observe all content elements
      if (contentRef.current) {
        const toptitle = contentRef.current.querySelector('[data-animate-id="content-toptitle"]');
        const h2 = contentRef.current.querySelector('[data-animate-id="content-h2"]');
        const p = contentRef.current.querySelector('[data-animate-id="content-p"]');
        
        if (toptitle) elementObserver.observe(toptitle);
        if (h2) elementObserver.observe(h2);
        if (p) elementObserver.observe(p);
      }
    }, 100);

    return () => {
      if (sectionRef.current) {
        sectionObserver.unobserve(sectionRef.current);
      }
      clearTimeout(timeoutId);
      cardRefs.current.forEach((ref) => {
        if (ref) {
          elementObserver.unobserve(ref);
        }
      });
      if (contentRef.current) {
        const toptitle = contentRef.current.querySelector('[data-animate-id="content-toptitle"]');
        const h2 = contentRef.current.querySelector('[data-animate-id="content-h2"]');
        const p = contentRef.current.querySelector('[data-animate-id="content-p"]');
        
        if (toptitle) elementObserver.unobserve(toptitle);
        if (h2) elementObserver.unobserve(h2);
        if (p) elementObserver.unobserve(p);
      }
    };
  }, [hasAnimated]);

  const formatNumber = (value, stat) => {
    if (stat.isYear) {
      return Math.round(value).toString();
    }
    if (stat.isDecimal) {
      return value.toFixed(1);
    }
    return Math.round(value).toString();
  };

  return (
    <div className="our-stats-section" ref={sectionRef}>
      <div className="container">
        <div className="our-stats-inner-wrap">
          <div className="our-stats-row">
            <div className="our-stats-left">
              <div className="our-stats-left-in">
                <img 
                  src="/Image/oval-shape-marketing.png" 
                  className="oval-shape-marketing" 
                  alt="oval shape marketing" 
                  loading="lazy" 
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="our-stats-inner-row">
                  {statsData.map((stat, index) => (
                    <div key={index} className="our-stats-inner-col">
                      <div 
                        ref={(el) => (cardRefs.current[index] = el)}
                        data-animate-id={`card-${index}`}
                        className={`our-stats-card-outer ${visibleElements.has(`card-${index}`) ? 'fade-up-visible' : 'fade-up-hidden'}`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="our-stats-card">
                          <div className="our-stats-number-wrap">
                            <p>
                              <span className="counter">{formatNumber(counters[index], stat)}</span>
                              {stat.suffix && <span>{stat.suffix}</span>}
                            </p>
                          </div>
                          <div className="our-stats-title-wrap">
                            <p>{stat.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <img 
                  className="stats-dotted-image" 
                  src="/Image/dot-img.svg" 
                  alt="Dot" 
                  loading="lazy" 
                />
                <img 
                  className="stats-glow-shp" 
                  src="/Image/stats-blur.webp" 
                  alt="Dot" 
                  loading="lazy" 
                />
              </div>
            </div>
            <div className="our-stats-right">
              <div 
                ref={contentRef}
                className="our-stats-content"
              >
                <span 
                  data-animate-id="content-toptitle"
                  className={`toptitle ${visibleElements.has('content-toptitle') ? 'fade-up-visible' : 'fade-up-hidden'}`}
                  style={{ animationDelay: '0.1s' }}
                >
                  Our stats
                </span>
                <h2 
                  data-animate-id="content-h2"
                  className={visibleElements.has('content-h2') ? 'fade-up-visible' : 'fade-up-hidden'}
                  style={{ animationDelay: '0.2s' }}
                >
                  Expertise to transform business with Technology{' '}
                  <span>and Marketing</span>
                </h2>
                <p 
                  data-animate-id="content-p"
                  className={visibleElements.has('content-p') ? 'fade-up-visible' : 'fade-up-hidden'}
                  style={{ animationDelay: '0.3s' }}
                >
                  We go beyond maintaining operations—we empower businesses with data, insights, and best practices to stay
                  ahead in an ever-evolving digital landscape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <img 
        className="our-stats-bg" 
        src="/Image/statsbg.webp" 
        alt="our stats background" 
        loading="lazy" 
      />
    </div>
  );
};

export default StatsSection;


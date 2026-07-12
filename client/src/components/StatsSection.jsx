/* Stats Section component - Displays company statistics with glass cards and animated counters */
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './StatsSection.css';

gsap.registerPlugin(ScrollTrigger);

const StatsSection = () => {
  const [counters, setCounters] = useState([0, 0, 0, 0, 0, 0]);
  const hasAnimated = useRef(false);
  const sectionRef = useScrollReveal({ stagger: 0.08 });

  const statsData = [
    { number: 2022, suffix: '', description: 'A National Award-Winning Company', isYear: true },
    { number: 1500, suffix: '+', description: 'Clients Worldwide' },
    { number: 750, suffix: '+', description: 'Professionals' },
    { number: 98.5, suffix: '%', description: 'Retention Rate', isDecimal: true },
    { number: 8000, suffix: '+', description: 'Projects Executed' },
    { number: 2, suffix: '', description: 'Location Presence' },
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const animateCounters = () => {
      statsData.forEach((stat, index) => {
        const proxy = { value: 0 };
        gsap.to(proxy, {
          value: stat.number,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            setCounters((prev) => {
              const next = [...prev];
              next[index] = proxy.value;
              return next;
            });
          }
        });
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 70%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        animateCounters();
      }
    });

    return () => trigger.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
                      <div className="our-stats-card-outer" data-reveal>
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
              <div className="our-stats-content">
                <span className="toptitle" data-reveal>
                  Our stats
                </span>
                <h2 data-reveal>
                  Expertise to transform business with Technology{' '}
                  <span>and Marketing</span>
                </h2>
                <p data-reveal>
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

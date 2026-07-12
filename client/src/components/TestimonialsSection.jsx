/* Testimonials Section component - Displays client testimonials with carousel navigation */
import React, { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsContainerRef = useRef(null);
  const cardRef = useRef(null);
  const headerRef = useScrollReveal({ stagger: 0.1 });

  const testimonials = [
    {
      id: 1,
      text: "The quality of Code Lemon Technologies' work was top-notch. Code Lemon Technologies ensured every detail met the client's expectations.",
      name: "Stathis Konstantinidis",
      title: "CEO, 50pm",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&fm=webp"
    },
    {
      id: 2,
      text: "Thanks to Code Lemon Technologies' team, our conversion rate doubled within a week of launching the new site.",
      name: "Sarah Liu",
      title: "CMO, TOPL Ltd",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&fm=webp"
    },
    {
      id: 3,
      text: "Their response time was 10 out of 10, and they were always available.",
      name: "Malcolm Riley",
      title: "Founder & CEO, The Golfers App",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&fm=webp"
    },
    {
      id: 4,
      text: "Code Lemon Technologies delivered exceptional results that exceeded our expectations. Their expertise and dedication are unmatched.",
      name: "Emily Chen",
      title: "Director, Tech Innovations",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&fm=webp"
    },
    {
      id: 5,
      text: "Working with Code Lemon Technologies transformed our digital presence. They are truly professionals who understand business needs.",
      name: "David Martinez",
      title: "VP of Operations, Global Solutions",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&fm=webp"
    }
  ];

  const getMaxVisible = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1023) return 2;
    return 3;
  };

  const [maxVisible, setMaxVisible] = useState(() => getMaxVisible());

  useEffect(() => {
    const handleResize = () => {
      setMaxVisible(getMaxVisible());
      if (currentIndex > testimonials.length - getMaxVisible()) {
        setCurrentIndex(Math.max(0, testimonials.length - getMaxVisible()));
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentIndex, testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return Math.max(0, testimonials.length - maxVisible);
      }
      return prev - 1;
    });
  };

  const handleNext = () => {
    setCurrentIndex((prev) => {
      if (prev >= testimonials.length - maxVisible) {
        return 0;
      }
      return prev + 1;
    });
  };

  // Calculate translateX based on actual card width
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const updateTranslateX = () => {
      if (cardRef.current && cardsContainerRef.current) {
        const cardWidth = cardRef.current.offsetWidth;
        const gap = parseInt(getComputedStyle(cardsContainerRef.current).gap) || 40;
        const slideDistance = cardWidth + gap;
        setTranslateX(-(currentIndex * slideDistance));
      }
    };

    updateTranslateX();
    window.addEventListener('resize', updateTranslateX);
    return () => window.removeEventListener('resize', updateTranslateX);
  }, [currentIndex, maxVisible]);

  const cardWidthStyle = maxVisible === 1 ? '100%' : maxVisible === 2 ? 'calc(50% - 20px)' : 'calc(33.333% - 27px)';

  // Auto-scroll functionality
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const autoScrollInterval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= testimonials.length - maxVisible) {
          return 0;
        }
        return prev + 1;
      });
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(autoScrollInterval);
  }, [testimonials.length, maxVisible, isPaused]);

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header" ref={headerRef}>
          <div className="testimonials-badge" data-reveal>
            <span className="testimonials-badge-icon">◆</span>
            <span>Client Testimonials</span>
          </div>
          <div className="testimonials-header-content">
            <div className="testimonials-title-wrapper">
              <h2 className="testimonials-title" data-reveal>
                What Our Client Says{' '}
                <span>About Code Lemon Technologies</span>
              </h2>
              <p className="testimonials-description" data-reveal>
                We go beyond maintaining operations—we empower businesses with data, insights, and best practices to stay ahead in an ever-evolving digital landscape.
              </p>
            </div>
          </div>
        </div>

        <div 
          className="testimonials-cards-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            ref={cardsContainerRef}
            className="testimonials-cards"
            style={{ transform: `translateX(${translateX}px)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                ref={index === 0 ? cardRef : null}
                className="testimonial-card"
                style={{ width: cardWidthStyle }}
              >
                <div className="testimonial-quote-icon">99</div>
                <div className="testimonial-content">
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-author">
                    <h4 className="testimonial-name">{testimonial.name}</h4>
                    <p className="testimonial-title">{testimonial.title}</p>
                  </div>
                </div>
                <div className="testimonial-bg-circle"></div>
                <div className="testimonial-image-wrapper">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="testimonial-image"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-navigation">
          <button 
            className="testimonials-nav-button" 
            onClick={handlePrev}
            aria-label="Previous testimonials"
          >
            <span className="nav-arrow">←</span>
          </button>
          <button 
            className="testimonials-nav-button" 
            onClick={handleNext}
            aria-label="Next testimonials"
          >
            <span className="nav-arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;


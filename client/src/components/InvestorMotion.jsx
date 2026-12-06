/* Animated graphs for the Investors page: market opportunity comparison and solution differentiators */
import React, { useEffect, useRef, useState } from 'react';
import './InvestorMotion.css';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInView(threshold = 0.35) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold });
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function CountUp({ to, prefix = '', suffix = '', active, duration = 1400 }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    if (reducedMotion()) { setValue(to); return undefined; }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, to, duration]);
  return <>{prefix}{value}{suffix}</>;
}

const comparisons = [
  { label: 'Operational cost', before: 100, after: 70, note: 'Up to 30% lower' },
  { label: 'Time to market', before: 100, after: 60, note: '40% faster' },
];

export function OpportunityGraphs() {
  const [ref, inView] = useInView();
  return (
    <div className={`im-opportunity${inView ? ' is-in' : ''}`} ref={ref}>
      <div className="im-opportunity-copy">
        <p className="im-lead">
          Businesses lose an estimated <strong>$50B every year</strong> to slow digital transformation and
          outdated technology. We close that gap with AI-powered platforms that run leaner and ship faster.
        </p>
        <ul className="im-tiles">
          <li>
            <strong><CountUp to={50} prefix="$" suffix="B+" active={inView} /></strong>
            <span>Lost annually to inefficient systems</span>
          </li>
          <li>
            <strong><CountUp to={30} suffix="%" active={inView} /></strong>
            <span>Lower operating costs</span>
          </li>
          <li>
            <strong><CountUp to={40} suffix="%" active={inView} /></strong>
            <span>Faster time-to-market</span>
          </li>
        </ul>
      </div>

      <figure className="im-card" aria-label="Legacy systems compared with the Code Lemon platform">
        <figcaption className="im-card-head">
          <span>Legacy stack vs. Code Lemon platform</span>
          <span className="im-card-sub">Indexed, legacy = 100</span>
        </figcaption>
        {comparisons.map((row, i) => (
          <div className="im-compare" key={row.label} style={{ '--delay': `${i * 250}ms` }}>
            <div className="im-compare-top">
              <span className="im-compare-label">{row.label}</span>
              <span className="im-compare-note">{row.note}</span>
            </div>
            <div className="im-bar-row">
              <span className="im-bar-name">Legacy</span>
              <div className="im-track"><div className="im-bar im-bar--legacy" style={{ '--w': `${row.before}%` }} /></div>
              <span className="im-bar-value">{row.before}</span>
            </div>
            <div className="im-bar-row">
              <span className="im-bar-name">Code Lemon</span>
              <div className="im-track"><div className="im-bar im-bar--ours" style={{ '--w': `${row.after}%` }} /></div>
              <span className="im-bar-value">{row.after}</span>
            </div>
          </div>
        ))}
      </figure>
    </div>
  );
}

const features = [
  {
    key: 'ai',
    title: 'Proprietary AI technology',
    text: 'Machine learning models that adapt and learn from each business’s own patterns.',
    graphic: (
      <svg viewBox="0 0 200 70" aria-hidden="true">
        <path className="im-line im-line--faint" d="M0 52 C30 50 40 40 70 42 S120 30 140 24 S180 12 200 10" />
        <path className="im-line" d="M0 58 C25 56 45 44 70 40 S115 26 140 20 S180 8 200 6" />
        <circle className="im-dot" cx="200" cy="6" r="4" />
      </svg>
    ),
  },
  {
    key: 'timing',
    title: 'Strategic market timing',
    text: 'Entering at the peak of digital transformation demand.',
    graphic: (
      <svg viewBox="0 0 200 70" aria-hidden="true">
        {[14, 24, 34, 48, 62].map((h, i) => (
          <rect key={h} className="im-col" x={8 + i * 38} y={68 - h} width="26" height={h} rx="4" style={{ '--i': i }} />
        ))}
      </svg>
    ),
  },
  {
    key: 'scale',
    title: 'Proven scalability',
    text: 'Architecture designed to carry enterprise-level growth without a rewrite.',
    graphic: (
      <svg viewBox="0 0 200 70" aria-hidden="true">
        {[0, 1, 2, 3].map((row) =>
          Array.from({ length: row + 1 }).map((_, col) => (
            <rect key={`${row}-${col}`} className="im-block" x={10 + col * 40} y={50 - row * 16} width="34" height="12" rx="3" style={{ '--i': row * 2 + col }} />
          ))
        )}
      </svg>
    ),
  },
];

export function SolutionGraphs() {
  const [ref, inView] = useInView();
  return (
    <div className={`im-solution${inView ? ' is-in' : ''}`} ref={ref}>
      <p className="im-lead im-lead--solution">
        Code Lemon Technologies delivers software, AI platforms and digital transformation services that help
        businesses scale efficiently and stay competitive.
      </p>
      <div className="im-features">
        {features.map((feature, i) => (
          <article className="im-feature" key={feature.key} style={{ '--delay': `${i * 160}ms` }}>
            <div className="im-graphic">{feature.graphic}</div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
        <article className="im-feature im-feature--team" style={{ '--delay': '480ms' }}>
          <div className="im-team-count"><CountUp to={50} suffix="+" active={inView} /></div>
          <div className="im-people" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, i) => <span key={i} style={{ '--i': i }} />)}
          </div>
          <h3>Expert team</h3>
          <p>Professionals with deep industry expertise and a proven track record.</p>
        </article>
      </div>
    </div>
  );
}

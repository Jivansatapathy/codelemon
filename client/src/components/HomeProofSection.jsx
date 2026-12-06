/* "Code Lemon in numbers" section - clean number count-up animation only */
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function parseStatValue(raw) {
  const str = String(raw);
  const match = str.match(/^([^\d.-]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const decimals = (numStr.split('.')[1] || '').length;
  return {
    prefix,
    target: parseFloat(numStr),
    decimals,
    suffix,
    raw: str,
  };
}

export default function HomeProofSection({ stats }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return undefined;

    const valueNodes = Array.from(section.querySelectorAll('[data-stat-value]'));
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          valueNodes.forEach((el, idx) => {
            const parsed = parseStatValue(el.getAttribute('data-stat-value'));
            if (!parsed) return;

            const formatValue = (num) => {
              const formatted =
                parsed.decimals > 0 ? num.toFixed(parsed.decimals) : Math.round(num).toString();
              return `${parsed.prefix}${formatted}${parsed.suffix}`;
            };

            el.textContent = formatValue(0);
            const counter = { val: 0 };
            gsap.to(counter, {
              val: parsed.target,
              duration: 1.25,
              delay: idx * 0.06,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = formatValue(counter.val);
              },
              onComplete: () => {
                el.textContent = parsed.raw;
              },
            });
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, [stats]);

  return (
    <section className="home-section home-proof" ref={sectionRef} aria-labelledby="home-proof-title">
      <div className="home-wrap wrap home-proof-grid">
        <header className="home-section-head">
          <h2 id="home-proof-title">Code Lemon in numbers</h2>
          <Link to="/about" className="home-plain-link">
            Meet Code Lemon <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <dl className="home-stat-grid">
          {stats.map(([value, label]) => (
            <div key={label} className="home-stat-cell">
              <span className="home-stat-line" aria-hidden="true" />
              <dt>{label}</dt>
              <dd>
                <span className="home-stat-num" data-stat-value={value}>
                  {value}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* SAP Consulting, Implementation & Corporate Training page for Code Lemon Technologies Private Limited */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SapCapabilityArchitecture,
  SapGlobalNetwork,
  SapHeroBackdrop,
  SapHeroVisualStage,
  SapOperationsConsole,
} from '../components/SapMotionGraphics';
import {
  sapCommitmentSection,
  sapConsultingSection,
  sapEligibilitySection,
  sapFinalCtaSection,
  sapFresherSection,
  sapGlobalSection,
  sapHeroContent,
  sapImages,
  sapPracticalSection,
  sapTrainingSection,
  sapWhyChooseSection,
} from '../data/sapConsultingData';
import './ServiceDetail.css';
import './SapConsulting.css';

gsap.registerPlugin(ScrollTrigger);

const trainingCategories = [
  'All',
  'Technical & Infrastructure',
  'Functional',
  'Development',
  'Platform & Database',
  'Next-Gen ERP',
  'Operations & Support',
];

const eligibilityFilters = [
  { id: 'all', label: 'All Profiles' },
  { id: 'graduates', label: 'Graduates & Freshers' },
  { id: 'professionals', label: 'IT & Working Professionals' },
  { id: 'tracks', label: 'Module Aspirants' },
];

export default function SapConsulting() {
  const pageRef = useRef(null);
  const progressFillRef = useRef(null);

  const [activeCapability, setActiveCapability] = useState(sapConsultingSection.capabilities[0].id);
  const [activeEngagementStage, setActiveEngagementStage] = useState(0);
  const [trainingFilter, setTrainingFilter] = useState('All');
  const [activeFresherStage, setActiveFresherStage] = useState(0);
  const [operationsDomain, setOperationsDomain] = useState('all');
  const [eligibilityFilter, setEligibilityFilter] = useState('all');

  useEffect(() => {
    document.title = 'SAP Consulting, Implementation & Corporate Training | Code Lemon Technologies';
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    const handlePointerMove = (event) => {
      if (reducedMotion || isMobile) return;
      const hero = root.querySelector('.sap-hero');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      if (event.clientY > rect.bottom) return;
      hero.style.setProperty('--sap-spot-x', `${event.clientX - rect.left}px`);
      hero.style.setProperty('--sap-spot-y', `${event.clientY - rect.top}px`);
      hero.setAttribute('data-spotlight', 'true');
    };

    root.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (reducedMotion) {
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = 'scaleY(1)';
      }
      return () => root.removeEventListener('pointermove', handlePointerMove);
    }

    const ctx = gsap.context(() => {
      // Hero entrance choreography
      gsap.from('.sap-hero-stagger', {
        y: isMobile ? 14 : 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.sap-hero-stage-card', {
        y: isMobile ? 16 : 28,
        scale: 0.98,
        opacity: 0,
        duration: 0.85,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Subtle desktop parallax on the hero visual stage
      if (!isMobile) {
        gsap.to('.sap-hero-figure img', {
          yPercent: 6,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.sap-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Section-level staggered reveals — never hide content at opacity: 0 before entry
      gsap.utils.toArray('.sap-reveal-group').forEach((group) => {
        const items = group.querySelectorAll('.sap-reveal-item');
        if (!items.length) return;
        ScrollTrigger.create({
          trigger: group,
          start: 'top 95%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              items,
              { y: isMobile ? 10 : 18, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                duration: 0.52,
                stagger: 0.05,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              }
            );
          },
        });
      });

      // Media frames subtle reveal
      gsap.utils.toArray('.sap-media-frame').forEach((frame) => {
        ScrollTrigger.create({
          trigger: frame,
          start: 'top 95%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              frame,
              { scale: 0.975, opacity: 0.35 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.6,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              }
            );
          },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      // Scroll-linked 3-stage fresher journey progression rail
      if (progressFillRef.current) {
        gsap.fromTo(
          progressFillRef.current,
          { scaleY: 0.08 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.sap-stages-timeline',
              start: 'top 72%',
              end: 'bottom 70%',
              scrub: isMobile ? false : true,
            },
          }
        );
      }
    }, root);

    return () => {
      root.removeEventListener('pointermove', handlePointerMove);
      ctx.revert();
    };
  }, []);

  const visibleExercisesCount = operationsDomain === 'all'
    ? sapPracticalSection.exercises.length
    : sapPracticalSection.exercises.filter((item) => item.domain === operationsDomain).length;

  return (
    <div className="sap-page" ref={pageRef}>
      {/* HERO SECTION */}
      <section className="sap-hero" aria-labelledby="sap-hero-title">
        <SapHeroBackdrop />
        <div className="service-wrap sap-hero-grid">
          <div className="sap-hero-copy">
            <nav className="service-breadcrumb sap-hero-stagger" aria-label="Breadcrumb">
              <Link to="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">SAP Consulting &amp; Training</span>
            </nav>

            <h1 id="sap-hero-title" className="sap-hero-stagger">
              {sapHeroContent.title}
            </h1>
            <p className="sap-hero-subtitle sap-hero-stagger">{sapHeroContent.subtitle}</p>

            <div className="sap-hero-body sap-hero-stagger">
              {sapHeroContent.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="service-actions sap-hero-stagger">
              <a className="service-button service-button-primary sap-hero-btn" href={sapHeroContent.primaryCta.to}>
                <span>{sapHeroContent.primaryCta.label}</span>
                <span className="sap-btn-arrow" aria-hidden="true">↗</span>
              </a>
              <Link className="service-button service-button-outline sap-hero-btn" to={sapHeroContent.secondaryCta.to}>
                <span>{sapHeroContent.secondaryCta.label}</span>
                <span className="sap-btn-arrow" aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="sap-hero-visual-col">
            <SapHeroVisualStage image={sapImages.heroEnterprise} />

            <dl className="sap-hero-metrics sap-hero-stagger">
              {sapHeroContent.highlights.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 1. SAP CONSULTING & ENTERPRISE SOLUTIONS */}
      <section className="service-section sap-consulting-section" id="sap-consulting" aria-labelledby="sap-consulting-title">
        <div className="service-wrap">
          <div className="sap-split-intro sap-reveal-group">
            <header className="service-section-head sap-reveal-item">
              <p className="service-label">{sapConsultingSection.label}</p>
              <h2 id="sap-consulting-title">{sapConsultingSection.title}</h2>
            </header>
            <div className="sap-prose-stack sap-reveal-item">
              {sapConsultingSection.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </div>

          <h3 className="sap-subsection-heading">{sapConsultingSection.capabilitiesTitle}</h3>
          <div className="sap-cap-split">
            <div className="sap-cap-list sap-reveal-group" role="tablist" aria-label="SAP Consulting Capabilities">
              {sapConsultingSection.capabilities.map((cap) => {
                const isSelected = activeCapability === cap.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`sap-cap-item sap-reveal-item ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setActiveCapability(cap.id)}
                    onMouseEnter={() => setActiveCapability(cap.id)}
                  >
                    <div className="sap-cap-item-top">
                      <span className="sap-cap-num">{cap.code}</span>
                      <span className="sap-cap-stage">{cap.stageLabel}</span>
                      <span className="sap-cap-arrow" aria-hidden="true">→</span>
                    </div>
                    <h4>{cap.title}</h4>
                    <p>{cap.summary}</p>
                    <ul className="sap-cap-inline-tags" aria-hidden="true">
                      {cap.lanes.map((lane) => (
                        <li key={lane.code}>{lane.code}</li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            <div className="sap-cap-stage-wrap">
              <SapCapabilityArchitecture
                capability={
                  sapConsultingSection.capabilities.find((c) => c.id === activeCapability)
                  || sapConsultingSection.capabilities[0]
                }
                capabilities={sapConsultingSection.capabilities}
                onSelect={setActiveCapability}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SAP CONSULTING FOR GLOBAL CLIENTS */}
      <section className="service-section sap-global-section" id="sap-global" aria-labelledby="sap-global-title">
        <div className="service-wrap">
          <div className="sap-split-intro sap-reveal-group">
            <header className="service-section-head sap-reveal-item">
              <p className="service-label">{sapGlobalSection.label}</p>
              <h2 id="sap-global-title">{sapGlobalSection.title}</h2>
            </header>
            <div className="sap-global-intro-right sap-reveal-item">
              <p className="sap-global-summary">{sapGlobalSection.summary}</p>
              <ul className="sap-delivery-pillars">
                {sapGlobalSection.deliveryPillars.map((pillar, idx) => (
                  <li key={pillar.title}>
                    <span className="sap-pillar-tag">0{idx + 1}</span>
                    <div>
                      <strong>{pillar.title}</strong>
                      <span>{pillar.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sap-global-showcase">
            <figure className="sap-media-frame sap-media-frame--global">
              <img
                src={sapImages.consultingTeam.src}
                alt={sapImages.consultingTeam.alt}
                width={sapImages.consultingTeam.width}
                height={sapImages.consultingTeam.height}
                loading="lazy"
              />
            </figure>

            <SapGlobalNetwork
              regions={sapGlobalSection.regions}
              stages={sapGlobalSection.engagementStages}
              activeStageIndex={activeEngagementStage}
              onStageChange={setActiveEngagementStage}
            />
          </div>
        </div>
      </section>

      {/* 3. SAP CORPORATE TRAINING & PROFESSIONAL DEVELOPMENT */}
      <section className="service-section sap-training-section" id="sap-training" aria-labelledby="sap-training-title">
        <div className="service-wrap">
          <div className="sap-split-intro sap-reveal-group">
            <header className="service-section-head sap-reveal-item">
              <p className="service-label">{sapTrainingSection.label}</p>
              <h2 id="sap-training-title">{sapTrainingSection.title}</h2>
              <ul className="sap-industry-pills" aria-label="Enterprise industries served">
                {sapTrainingSection.industries.map((industry) => (
                  <li key={industry}>{industry}</li>
                ))}
              </ul>
            </header>
            <div className="sap-prose-stack sap-reveal-item">
              {sapTrainingSection.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </div>

          <div className="sap-modules-header">
            <div>
              <h3 className="sap-subsection-heading">{sapTrainingSection.modulesTitle}</h3>
              <p className="sap-muted-text">{sapTrainingSection.modulesIntro}</p>
            </div>
            <div className="sap-filter-row" role="tablist" aria-label="Filter SAP training modules by track">
              {trainingCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={trainingFilter === cat}
                  className={`sap-filter-pill ${trainingFilter === cat ? 'is-active' : ''}`}
                  onClick={() => setTrainingFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <ul className="sap-module-grid sap-reveal-group">
            {sapTrainingSection.modules.map((mod) => {
              const matches = trainingFilter === 'All' || mod.category === trainingFilter;
              return (
                <li
                  key={mod.name}
                  className={`sap-module-card sap-reveal-item ${matches ? 'is-match' : 'is-dimmed'}`}
                >
                  <div className="sap-module-top">
                    <span className="service-feature-icon" aria-hidden="true">
                      <i className={mod.icon} />
                    </span>
                    <span className="sap-module-cat">{mod.category}</span>
                  </div>
                  <h4>{mod.name}</h4>
                  <p>{mod.focus}</p>
                </li>
              );
            })}
          </ul>
          <p className="sap-muted-footer">{sapTrainingSection.modulesFooter}</p>
        </div>
      </section>

      {/* 4 & 5. SAP FRESHER PROGRAM + THREE-STAGE DEVELOPMENT MODEL */}
      <section className="service-section sap-fresher-section" id="sap-fresher" aria-labelledby="sap-fresher-title">
        <div className="service-wrap">
          <div className="sap-fresher-banner sap-reveal-group">
            <div className="sap-reveal-item">
              <p className="service-label">{sapFresherSection.label}</p>
              <h2 id="sap-fresher-title">{sapFresherSection.title}</h2>
              <p className="sap-announcement">{sapFresherSection.announcement}</p>
              <div className="sap-prose-stack">
                {sapFresherSection.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
              <p className="sap-objective-callout">{sapFresherSection.objective}</p>
            </div>

            <aside className="sap-pillars-card sap-reveal-item" aria-label="Learning approach pillars">
              <h3>{sapFresherSection.pillarsLead}</h3>
              <ul className="sap-pillars-list">
                {sapFresherSection.pillars.map((pillar, index) => (
                  <li key={pillar}>
                    <span className="sap-pillar-num">0{index + 1}</span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="sap-stages-wrapper" id="sap-stages">
            <div className="sap-stages-header">
              <h3 className="sap-subsection-heading">{sapFresherSection.stagesTitle}</h3>
              <div className="sap-stage-switcher" role="tablist" aria-label="Select Fresher Program stage">
                {sapFresherSection.stages.map((item, idx) => (
                  <button
                    key={item.stage}
                    type="button"
                    role="tab"
                    aria-selected={activeFresherStage === idx}
                    className={`sap-filter-pill ${activeFresherStage === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveFresherStage(idx)}
                  >
                    {item.stage}
                  </button>
                ))}
              </div>
            </div>

            <div className="sap-stages-timeline">
              <div className="sap-timeline-rail" aria-hidden="true">
                <div className="sap-timeline-fill" ref={progressFillRef} />
              </div>

              <ol className="sap-stage-list sap-reveal-group">
                {sapFresherSection.stages.map((item, idx) => (
                  <li
                    key={item.stage}
                    className={`sap-stage-card sap-reveal-item ${activeFresherStage === idx ? 'is-focused' : ''}`}
                    onMouseEnter={() => setActiveFresherStage(idx)}
                  >
                    <div className="sap-stage-marker" aria-hidden="true">
                      <span>0{idx + 1}</span>
                    </div>
                    <div className="sap-stage-content">
                      <p className="sap-stage-tag">{item.stage}</p>
                      <h4>{item.title}</h4>
                      <p className="sap-stage-summary">{item.summary}</p>
                      <p className="sap-list-lead">{item.lead}</p>
                      <ul className="sap-bullet-list sap-bullet-list--two-col">
                        {item.activities.map((activity) => (
                          <li key={activity}>{activity}</li>
                        ))}
                      </ul>
                      {item.disclaimer && (
                        <p className="sap-disclaimer-note">{item.disclaimer}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRACTICAL SAP LEARNING – BEYOND CLASSROOM TRAINING */}
      <section className="service-section sap-practical-section" id="sap-practical" aria-labelledby="sap-practical-title">
        <div className="service-wrap">
          <div className="sap-practical-grid">
            <div className="sap-practical-left sap-reveal-group">
              <header className="service-section-head sap-reveal-item">
                <p className="service-label">{sapPracticalSection.label}</p>
                <h2 id="sap-practical-title">{sapPracticalSection.title}</h2>
                <p>{sapPracticalSection.intro}</p>
              </header>

              <figure className="sap-media-frame sap-media-frame--ops">
                <img
                  src={sapImages.cloudOperations.src}
                  alt={sapImages.cloudOperations.alt}
                  width={sapImages.cloudOperations.width}
                  height={sapImages.cloudOperations.height}
                  loading="lazy"
                />
              </figure>

              <div className="sap-prose-stack sap-reveal-item">
                {sapPracticalSection.closingParagraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>

            <div className="sap-practical-right">
              <SapOperationsConsole
                activeDomain={operationsDomain}
                onDomainChange={setOperationsDomain}
                visibleCount={visibleExercisesCount}
              />

              <p className="sap-list-lead">{sapPracticalSection.listLead}</p>
              <ul className="sap-exercise-grid sap-reveal-group">
                {sapPracticalSection.exercises.map((ex, idx) => {
                  const isMatch = operationsDomain === 'all' || ex.domain === operationsDomain;
                  return (
                    <li
                      key={ex.name}
                      className={`sap-exercise-item sap-reveal-item ${isMatch ? 'is-match' : 'is-dimmed'}`}
                    >
                      <div className="sap-exercise-meta">
                        <span className="sap-exercise-idx">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="sap-exercise-tcode">{ex.tcode}</span>
                      </div>
                      <strong>{ex.name}</strong>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE CODE LEMON TECHNOLOGIES */}
      <section className="service-section sap-why-section" id="sap-why-us" aria-labelledby="sap-why-title">
        <div className="service-wrap">
          <div className="sap-split-intro sap-reveal-group">
            <header className="service-section-head sap-reveal-item">
              <p className="service-label">{sapWhyChooseSection.label}</p>
              <h2 id="sap-why-title">{sapWhyChooseSection.title}</h2>
            </header>
            <p className="sap-why-intro sap-reveal-item">{sapWhyChooseSection.intro}</p>
          </div>

          <ul className="sap-why-grid sap-reveal-group">
            {sapWhyChooseSection.reasons.map((reason, idx) => (
              <li key={reason.title} className={`sap-why-card sap-reveal-item ${idx === 0 ? 'is-featured' : ''}`}>
                <span className="service-feature-icon" aria-hidden="true">
                  <i className={reason.icon} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. WHO CAN JOIN OUR SAP FRESHER PROGRAM */}
      <section className="service-section sap-eligibility-section" id="sap-eligibility" aria-labelledby="sap-eligibility-title">
        <div className="service-wrap">
          <div className="sap-eligibility-head">
            <header className="service-section-head">
              <p className="service-label">{sapEligibilitySection.label}</p>
              <h2 id="sap-eligibility-title">{sapEligibilitySection.title}</h2>
              <p>{sapEligibilitySection.lead}</p>
            </header>
            <div className="sap-filter-row" role="tablist" aria-label="Filter eligible profiles">
              {eligibilityFilters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={eligibilityFilter === filter.id}
                  className={`sap-filter-pill ${eligibilityFilter === filter.id ? 'is-active' : ''}`}
                  onClick={() => setEligibilityFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <ul className="sap-eligibility-grid sap-reveal-group">
            {sapEligibilitySection.profiles.map((profile, idx) => {
              const isMatch = eligibilityFilter === 'all' || profile.group === eligibilityFilter;
              return (
                <li
                  key={profile.label}
                  className={`sap-eligibility-item sap-reveal-item ${isMatch ? 'is-match' : 'is-dimmed'}`}
                >
                  <span className="sap-eligibility-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span>{profile.label}</span>
                </li>
              );
            })}
          </ul>
          <p className="sap-eligibility-note">{sapEligibilitySection.note}</p>
        </div>
      </section>

      {/* 9 & 10. OUR COMMITMENT + FINAL CTA */}
      <section className="service-section sap-commitment-section" id="sap-commitment" aria-labelledby="sap-commitment-title">
        <div className="service-wrap sap-commitment-grid sap-reveal-group">
          <header className="service-section-head sap-reveal-item">
            <p className="service-label">{sapCommitmentSection.label}</p>
            <h2 id="sap-commitment-title">{sapCommitmentSection.title}</h2>
          </header>
          <div className="sap-prose-stack sap-reveal-item">
            {sapCommitmentSection.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sap-final-cta" id="sap-cta" aria-labelledby="sap-cta-title">
        <div className="service-wrap">
          <header className="sap-final-cta-head sap-reveal-group">
            <p className="sap-final-label sap-reveal-item">{sapFinalCtaSection.label}</p>
            <h2 id="sap-cta-title" className="sap-reveal-item">{sapFinalCtaSection.title}</h2>
          </header>

          <div className="sap-cta-dual-grid sap-reveal-group">
            <article className="sap-cta-card sap-cta-card--business sap-reveal-item">
              <span className="sap-cta-eyebrow">Enterprise Consulting</span>
              <h3>{sapFinalCtaSection.business.heading}</h3>
              <p>{sapFinalCtaSection.business.copy}</p>
              <Link className="service-button sap-cta-btn-primary" to={sapFinalCtaSection.business.to}>
                {sapFinalCtaSection.business.ctaLabel}
                <span aria-hidden="true">↗</span>
              </Link>
            </article>

            <article className="sap-cta-card sap-cta-card--talent sap-reveal-item">
              <span className="sap-cta-eyebrow">Corporate Training &amp; Internship</span>
              <h3>{sapFinalCtaSection.students.heading}</h3>
              <p>{sapFinalCtaSection.students.copy}</p>
              <Link className="service-button sap-cta-btn-outline" to={sapFinalCtaSection.students.to}>
                {sapFinalCtaSection.students.ctaLabel}
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </div>

          <div className="sap-final-signature">
            <strong>{sapFinalCtaSection.companyName}</strong>
            <span>{sapFinalCtaSection.tagline}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

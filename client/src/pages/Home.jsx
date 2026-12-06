import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesList } from '../data/servicesList';
import { sapImages } from '../data/sapConsultingData';
import { serviceProjectsSeed } from '../data/serviceProjectsSeed';
import { getAllProjects } from '../firebase/projectsService';
import './Home.css';

const heroTitleLead = 'built around ';
const heroTitleWords = ['you', 'teams', 'users'];
const heroTitle = ['Custom software', `${heroTitleLead}${heroTitleWords[0]}.`];
const heroTitleLength = heroTitle[0].length + heroTitle[1].length;
const heroWordDelay = { hold: 2600, erase: 65, type: 105 };

function advanceHeroWord({ index, count, phase }) {
  if (phase === 'hold') return { index, count: count - 1, phase: 'erase' };
  if (phase === 'erase') {
    return count > 1
      ? { index, count: count - 1, phase }
      : { index: (index + 1) % heroTitleWords.length, count: 0, phase: 'type' };
  }

  const nextCount = count + 1;
  return { index, count: nextCount, phase: nextCount === heroTitleWords[index].length ? 'hold' : 'type' };
}

const serviceGroups = [
  { title: 'Design your product', copy: 'Give your product a clear identity and make it easy to use.', items: ['uiux-design', 'brand-identity-design'] },
  { title: 'Build your software', copy: 'Ship the website, store, app or platform your customers need.', items: ['web-development', 'app-development', 'ios-development', 'ecommerce-development', 'software-data-ai'] },
  { title: 'Run and grow it', copy: 'Reach customers, automate repeat work and bring in the expertise to keep going.', items: ['digital-reach', 'ai-services', 'cloud-services', 'sap-consulting', 'staffing-solutions'] },
];

const stats = [
  ['150+', 'Clients worldwide'], ['500+', 'Projects delivered'], ['50+', 'Professionals'],
  ['98.5%', 'Client retention'], ['2', 'Locations'], ['2025', 'MSME registration'],
];

const steps = [
  { title: 'Discovery and strategy', description: 'We talk to your team, define the problem and agree what the first release needs to do.', image: 'discovery' },
  { title: 'Design and development', description: 'We prototype key workflows, build in stages and share working releases for feedback.', image: 'design' },
  { title: 'Launch and improvement', description: 'We test, deploy and monitor the release, then use what we learn to plan the next improvements.', image: 'launch' },
];

const tools = [
  ['React', 'react'], ['Node.js', 'nodejs'], ['Python', 'python'], ['Flutter', 'flutter'],
  ['Angular', 'angular'], ['Laravel', 'laravel'], ['WordPress', 'wordpress'], ['WooCommerce', 'woocommerce'],
  ['Shopify', 'shopify'], ['PHP', 'php'], ['Magento', 'magento'], ['HubSpot', 'hubspot'],
];

const testimonials = [
  ['The quality of Code Lemon Technologies’ work was top-notch. Code Lemon Technologies ensured every detail met the client’s expectations.', 'Stathis Konstantinidis', 'CEO, 50pm'],
  ['Thanks to Code Lemon Technologies’ team, our conversion rate doubled within a week of launching the new site.', 'Sarah Liu', 'CMO, TOPL Ltd'],
  ['Their response time was 10 out of 10, and they were always available.', 'Malcolm Riley', 'Founder & CEO, The Golfers App'],
  ['Code Lemon Technologies delivered exceptional results that exceeded our expectations. Their expertise and dedication are unmatched.', 'Emily Chen', 'Director, Tech Innovations'],
  ['Working with Code Lemon Technologies transformed our digital presence. They are truly professionals who understand business needs.', 'David Martinez', 'VP of Operations, Global Solutions'],
];

// Services that have a page but no Featured Projects grid, so they are not in servicesList.
const extraServices = {
  'sap-consulting': {
    label: 'SAP Consulting & Training',
    image: sapImages.heroEnterprise.src,
    description: 'SAP implementation, consulting and corporate training for enterprise teams.',
  },
};

const servicesBySlug = {
  ...Object.fromEntries(servicesList.map((service) => [service.slug, service.label])),
  ...Object.fromEntries(Object.entries(extraServices).map(([slug, service]) => [slug, service.label])),
};

const firstProjectByService = (projects) => {
  const byService = {};
  for (const project of projects) {
    const current = byService[project.service];
    if (!current || (project.order ?? 0) < (current.order ?? 0)) byService[project.service] = project;
  }
  return byService;
};

const seedProjects = firstProjectByService(serviceProjectsSeed);

function WorkShowcase() {
  const [slug, setSlug] = useState('web-development');
  const [published, setPublished] = useState({});
  const project = published[slug] || seedProjects[slug];
  const seedImages = { 'web-development': '/home/commerce.webp', 'app-development': '/home/mobile.webp' };
  const image = published[slug] ? project.image : seedImages[slug] || project.image;

  useEffect(() => {
    let active = true;
    getAllProjects().then((projects) => {
      if (active) setPublished(firstProjectByService(projects));
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  return (
    <section className="home-section home-work" id="home-work" aria-labelledby="home-work-title">
      <div className="home-wrap wrap">
        <header className="home-section-head home-work-head">
          <div>
            <h2 id="home-work-title">Explore our work</h2>
            <p>See a project example for each service.</p>
          </div>
          <label className="home-project-filter">
            <span>Browse by service</span>
            <select value={slug} onChange={(event) => setSlug(event.target.value)}>
              {servicesList.filter((service) => service.slug !== 'staffing-solutions').map((service) => <option key={service.slug} value={service.slug}>{service.label}</option>)}
            </select>
          </label>
        </header>
        <p className="home-visually-hidden" aria-live="polite">{project.name}</p>
        <div className="home-work-feature" key={slug}>
          <div className="home-work-media" data-visual>
            <img src={image || '/home/studio.webp'} alt="" width="1100" height="760" loading="lazy"
              onError={(event) => {
                const fallback = '/home/studio.webp';
                if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback;
              }}
            />
          </div>
          <div className="home-work-details">
            <p className="home-kicker">{published[slug] ? servicesBySlug[slug] : 'Project example'}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="home-tags" aria-label="Project technologies">
              {(project.tags || []).map((tag, index) => <li key={`${tag}-${index}`}>{tag}</li>)}
            </ul>
            {project.link && <a className="home-plain-link" href={project.link} target="_blank" rel="noreferrer">Visit the project <span aria-hidden="true">↗</span></a>}
            <Link className="home-plain-link" to={`/${slug}`}>Explore {servicesBySlug[slug]} <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <Link className="home-plain-link home-work-all" to="/projects">Browse all projects <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}

function useHomeMoments(rootRef) {
  useEffect(() => {
    const root = rootRef.current?.parentElement;
    if (!root) return undefined;
    const load = (file) => import(/* @vite-ignore */ `/home/motion/${file}`);
    const mounts = [];
    let active = true;
    Promise.all([
      load('lib.js'),
      load('pinned-chapters/moment.js'),
      load('word-highlight/moment.js'),
    ]).then(([lib, chapters, highlight]) => {
      if (!active) return;
      for (const [id, module] of [['pinned-chapters', chapters], ['word-highlight', highlight]]) {
        const node = root.querySelector(`[data-moment="${id}"]`);
        mounts.push(module.default(node, {}, lib));
        node.dataset.momentMounted = '1';
      }
    }).catch(() => {});
    return () => {
      active = false;
      mounts.forEach((mount) => mount?.destroy?.());
    };
  }, [rootRef]);
}

function HeroVideo() {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const manualPlayback = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let shouldPlay = false;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const top = stage.getBoundingClientRect().top;
      const navHeight = parseFloat(getComputedStyle(stage).getPropertyValue('--nav'));
      const start = viewport * .68;
      const distance = Math.max(1, start - navHeight);
      const progress = preference.matches ? 1 : Math.min(1, Math.max(0, (start - top) / distance));
      stage.style.setProperty('--film-progress', progress.toFixed(4));

      const bounds = video.getBoundingClientRect();
      const visible = bounds.bottom > navHeight + 24 && bounds.top < viewport - 24;
      const autoPlay = !preference.matches && progress >= .92;
      const next = visible && (manualPlayback.current ?? autoPlay);
      if (next === shouldPlay && (next || video.paused)) return;
      shouldPlay = next;
      if (next) video.play().catch(() => {});
      else video.pause();
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const updatePreference = () => {
      manualPlayback.current = null;
      requestUpdate();
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    preference.addEventListener('change', updatePreference);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      preference.removeEventListener('change', updatePreference);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    manualPlayback.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section className="home-film-stage" ref={stageRef} aria-label="Studio showreel">
      <div className="home-hero-visual" data-visual>
        <video
          ref={videoRef}
          src="/home/banner.mp4"
          poster="/home/banner-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-label="Code Lemon Technologies showreel"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button className="home-hero-video-toggle" type="button" onClick={togglePlayback}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span> {playing ? 'Pause video' : 'Play video'}
        </button>
      </div>
    </section>
  );
}

function HeroTitle() {
  const [visibleCount, setVisibleCount] = useState(1);
  const [rotation, setRotation] = useState({ index: 0, count: heroTitleWords[0].length, phase: 'hold' });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const introFinished = visibleCount >= heroTitleLength;
  const word = heroTitleWords[reducedMotion ? 0 : rotation.index];

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) setVisibleCount(heroTitleLength);
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (introFinished || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const step = 24;
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const count = Math.min(heroTitleLength, 1 + Math.floor((performance.now() - startedAt) / step));
      setVisibleCount(count);
      if (count === heroTitleLength) window.clearInterval(timer);
    }, step);

    return () => window.clearInterval(timer);
  }, [introFinished, paused, reducedMotion]);

  useEffect(() => {
    if (!introFinished || paused || reducedMotion) return undefined;
    const timer = window.setTimeout(() => setRotation(advanceHeroWord), heroWordDelay[rotation.phase]);
    return () => window.clearTimeout(timer);
  }, [introFinished, paused, reducedMotion, rotation]);

  const toggleAnimation = () => {
    if (!paused) {
      setVisibleCount(heroTitleLength);
      setRotation({ index: rotation.index, count: word.length, phase: 'hold' });
    }
    setPaused(!paused);
  };

  const lines = [heroTitle[0], `${heroTitleLead}${word}.`];
  const controlLabel = paused ? 'Resume headline animation' : 'Pause headline animation';

  return (
    <div className="home-title-area">
      <h1 id="home-title" aria-label={heroTitle.join(' ')}>
        {lines.map((line, index) => {
          const lineStart = index === 0 ? 0 : heroTitle[0].length;
          const rotating = index === 1 && introFinished && !paused && !reducedMotion && rotation.phase !== 'hold';
          let typed = line.length;
          if (rotating) typed = heroTitleLead.length + rotation.count;
          if (!introFinished) typed = Math.max(0, Math.min(line.length, visibleCount - lineStart));
          const introCursor = !introFinished && typed > 0 && visibleCount <= lineStart + line.length;

          return (
            <span className="home-title-line" aria-hidden="true" key={index}>
              <span className={rotating || introCursor ? 'home-title-cursor' : undefined}>{line.slice(0, typed)}</span>
              <span className="home-title-pending">{line.slice(typed)}</span>
            </span>
          );
        })}
      </h1>
      <button className="home-title-toggle" type="button" aria-label={controlLabel} title={controlLabel} onClick={toggleAnimation}>
        <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
      </button>
    </div>
  );
}

function HeroBackground({ heroRef }) {
  const backgroundRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const background = backgroundRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const options = { signal: listeners.signal, passive: true };
    let frame = 0;
    let touchTimer = 0;

    const hideSpotlight = () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(touchTimer);
      background.removeAttribute('data-spotlight');
    };

    const moveSpotlight = ({ clientX, clientY }) => {
      if (reducedMotion.matches) return;

      window.clearTimeout(touchTimer);
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const { left, top } = background.getBoundingClientRect();
        background.style.setProperty('--spotlight-x', `${clientX - left}px`);
        background.style.setProperty('--spotlight-y', `${clientY - top}px`);
        background.setAttribute('data-spotlight', '');
      });
    };

    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'touch') moveSpotlight(event);
    }, options);
    hero.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'touch') hideSpotlight();
    }, options);
    hero.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'touch') return;
      moveSpotlight(event);
      touchTimer = window.setTimeout(hideSpotlight, 500);
    }, options);
    hero.addEventListener('pointercancel', hideSpotlight, options);
    reducedMotion.addEventListener('change', hideSpotlight, options);

    return () => {
      listeners.abort();
      hideSpotlight();
    };
  }, [heroRef]);

  return (
    <div className="home-hero-motion" ref={backgroundRef} aria-hidden="true">
      <span className="home-hero-spotlight" />
      <span className="home-hero-trace home-hero-trace--left" />
      <span className="home-hero-trace home-hero-trace--right" />
    </div>
  );
}

function Home() {
  const root = useRef(null);
  useHomeMoments(root);

  return (
    <>
      <section ref={root} className="home-hero hero" aria-labelledby="home-title" data-enter>
        <HeroBackground heroRef={root} />
        <div className="home-wrap wrap home-hero-copy">
          <HeroTitle />
          <p className="home-hero-intro t-lead">
            Launch a website or app, modernize an internal platform, or automate repetitive work with AI.
            We handle product design, engineering, and rollout.
          </p>
          <div className="home-actions btn-row">
            <Link to="/contact" className="home-button home-button-primary">Discuss your project <span aria-hidden="true">↗</span></Link>
            <a href="#home-work" className="home-button home-button-outline">See our work <span aria-hidden="true">↓</span></a>
          </div>
          <ul className="home-hero-services" aria-label="Featured services">
            <li><Link to="/web-development">Web development <span aria-hidden="true">↗</span></Link></li>
            <li><Link to="/app-development">Mobile apps <span aria-hidden="true">↗</span></Link></li>
            <li><Link to="/ai-services">AI automation <span aria-hidden="true">↗</span></Link></li>
          </ul>
        </div>
      </section>

      <HeroVideo />

      <section className="home-section home-services" id="home-services" aria-labelledby="home-services-title">
        <div className="home-wrap wrap">
          <header className="home-section-head">
            <h2 id="home-services-title">Services for each stage</h2>
            <p>Bring us an idea, an existing product or a workflow that needs improving.</p>
          </header>
          <div className="home-service-grid">
            {serviceGroups.map((group) => (
              <article className="home-service" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.copy}</p>
                <ul>
                  {group.items.map((slug) => {
                    const preview = seedProjects[slug] || extraServices[slug];
                    return (
                      <li key={slug}>
                        <Link className="home-service-link" to={`/${slug}`}>
                          <span className="home-service-link-top">
                            <span>{servicesBySlug[slug]}</span>
                            <span aria-hidden="true">↗</span>
                          </span>
                          <span className="home-service-link-preview">
                            <img
                              src={preview?.image || '/home/studio.webp'}
                              alt=""
                              width="96"
                              height="72"
                              loading="lazy"
                              onError={(event) => {
                                const fallback = '/home/studio.webp';
                                if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback;
                              }}
                            />
                            <span>{preview?.description}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WorkShowcase />

      <section className="home-section home-process" data-moment="pinned-chapters" aria-labelledby="home-process-title">
        <div className="home-wrap wrap mo-pc__grid">
          <div className="mo-pc__text">
            <h2 id="home-process-title">From discovery to launch</h2>
            <ol className="mo-pc__steps">
              {steps.map((step, index) => (
                <li className="mo-pc__step" key={step.title}>
                  <h3><span aria-hidden="true">0{index + 1}</span> {step.title}</h3>
                  <p><span className="mo-pc__p-in">{step.description}</span></p>
                  <figure className="mo-pc__visual">
                    <img src={`/home/${step.image}.webp`} alt="" width="1100" height="750" loading="lazy" />
                  </figure>
                </li>
              ))}
            </ol>
          </div>
          <div className="mo-pc__visuals frame" aria-hidden="true" />
        </div>
      </section>

      <section className="home-section home-ai" data-moment="word-highlight" aria-labelledby="home-ai-title">
        <div className="home-wrap wrap home-ai-grid">
          <div>
            <h2 id="home-ai-title" className="mo-wh__text">Put AI to work on the tasks that slow your team down.</h2>
            <Link to="/ai-services" className="home-button home-button-primary">Explore AI services <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-ai-map">
            <p className="home-kicker">Where AI can help</p>
            <ol>
              <li><span aria-hidden="true">01</span><div><h3>Find answers</h3><p>Search documents and internal knowledge.</p></div></li>
              <li><span aria-hidden="true">02</span><div><h3>Handle routine requests</h3><p>Draft replies and route requests for review.</p></div></li>
              <li><span aria-hidden="true">03</span><div><h3>Spot patterns in data</h3><p>Flag trends and help teams plan ahead.</p></div></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="home-section home-tools" aria-labelledby="home-tools-title">
        <div className="home-wrap wrap">
          <header className="home-section-head"><h2 id="home-tools-title">Tools we build with</h2><p>We choose the stack around the product, your team and what you need to maintain after launch.</p></header>
          <ul className="home-tool-grid">
            {tools.map(([name, icon]) => <li key={icon}><img src={`/home/tools/${icon}.svg`} alt="" width="34" height="34" loading="lazy" /><span>{name}</span></li>)}
            {['Webflow', 'React Native', 'Squarespace', 'GoHighLevel'].map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </section>

      <section className="home-section home-proof" aria-labelledby="home-proof-title">
        <div className="home-wrap wrap home-proof-grid">
          <header className="home-section-head"><h2 id="home-proof-title">Code Lemon in numbers</h2><Link to="/about" className="home-plain-link">Meet Code Lemon <span aria-hidden="true">↗</span></Link></header>
          <dl className="home-stat-grid">
            {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="home-section home-testimonials" aria-labelledby="home-testimonials-title">
        <div className="home-wrap wrap">
          <header className="home-section-head"><h2 id="home-testimonials-title">What clients say</h2></header>
          <div className="home-quotes">
            {testimonials.slice(0, 3).map(([quote, name, role]) => <ClientQuote key={name} quote={quote} name={name} role={role} />)}
          </div>
          <details className="home-more-quotes">
            <summary>Read more client feedback</summary>
            <div className="home-quotes">
              {testimonials.slice(3).map(([quote, name, role]) => <ClientQuote key={name} quote={quote} name={name} role={role} />)}
            </div>
          </details>
        </div>
      </section>

      <section className="home-section home-contact" aria-labelledby="home-contact-title">
        <div className="home-wrap wrap home-contact-grid">
          <h2 id="home-contact-title">What are you building?</h2>
          <div>
            <p>Tell us what you’re working on and where you need help.</p>
            <Link to="/contact" className="home-button home-button-primary">Discuss your project <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ClientQuote({ quote, name, role }) {
  return (
    <figure className="home-quote">
      <blockquote><p>“{quote}”</p></blockquote>
      <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
    </figure>
  );
}

export default Home;

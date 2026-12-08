import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import { getProjectsByService } from '../services/projectsService';
import { useLottiePlayerScript } from '../hooks/useLottiePlayerScript';
import './ServiceDetail.css';

const processPhotos = [
  ['/home/discovery.webp', 'A team planning a project together'],
  ['/home/design.webp', 'An interface taking shape on a tablet'],
  ['/services/process-build.webp', 'A laptop open to a code editor'],
  ['/home/launch.webp', 'Infrastructure supporting a live deployment'],
];

const localToolIcons = {
  Angular: 'angular',
  Flutter: 'flutter',
  HubSpot: 'hubspot',
  Laravel: 'laravel',
  Magento: 'magento',
  'Node.js': 'nodejs',
  PHP: 'php',
  Python: 'python',
  React: 'react',
  'React Native': 'react',
  Shopify: 'shopify',
  WooCommerce: 'woocommerce',
  WordPress: 'wordpress',
};

function SectionHeader({ title, description, id, label }) {
  return (
    <header className="service-section-head">
      {label && <p className="service-label">{label}</p>}
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
    </header>
  );
}

function ServiceHeroAnimation({ hero }) {
  const playerRef = useRef(null);
  const [ready, setReady] = useState(false);
  const scriptStatus = useLottiePlayerScript();

  useEffect(() => {
    const player = playerRef.current;
    if (scriptStatus !== 'ready' || !player) return undefined;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const presentationTime = 4.4;

    const settle = () => {
      const animation = player.getLottie();
      if (!animation?.isLoaded) return;
      player.pause();
      animation.goToAndStop(Math.floor(animation.getDuration(true) * .65), true);
    };
    const showAnimation = () => {
      const animation = player.getLottie();
      setReady(true);
      if (preference.matches) {
        settle();
      } else {
        player.setSpeed(Math.max(1, animation.getDuration() / presentationTime));
        player.play();
      }
    };
    const syncMotion = () => {
      if (preference.matches) settle();
      else player.play();
    };
    const useFallback = () => setReady(false);

    player.addEventListener('ready', showAnimation);
    player.addEventListener('error', useFallback);
    player.setAttribute('loop', '');
    preference.addEventListener('change', syncMotion);
    player.setAttribute('src', hero.animation);

    return () => {
      player.removeEventListener('ready', showAnimation);
      player.removeEventListener('error', useFallback);
      preference.removeEventListener('change', syncMotion);
    };
  }, [scriptStatus, hero.animation]);

  return (
    <figure className="service-hero-media" data-visual data-animation-ready={ready || undefined}>
      <img className="service-hero-fallback" src={hero.image} alt={hero.imageAlt} fetchPriority="high" width="1440" height="1080" />
      {scriptStatus === 'ready' && <lottie-player ref={playerRef} aria-hidden="true" background="transparent" loop />}
    </figure>
  );
}

function ServiceHero({ hero }) {
  return (
    <section className="service-hero hero" data-tone={hero.tone} aria-labelledby="service-title" data-enter>
      <div className="service-wrap wrap">
        <div className="service-hero-grid">
          <div className="service-hero-copy">
            <nav className="service-breadcrumb" aria-label="Breadcrumb">
              <Link to="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{hero.label}</span>
            </nav>
            <h1 id="service-title">{hero.title}</h1>
            <p className="service-hero-intro">{hero.description}</p>
            <div className="service-actions">
              {hero.actions.map(({ to, label }, index) => (
                <Link className={`service-button ${index === 0 ? 'service-button-primary' : 'service-button-outline'}`} key={to} to={to}>
                  {label}<span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
          <ServiceHeroAnimation hero={hero} key={hero.animation} />
        </div>
        {hero.stats.length > 0 && (
          <dl className="service-stats">
            {hero.stats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        )}
      </div>
    </section>
  );
}

function ProcessPhoto({ index, className = '', images }) {
  const [src, alt] = (images || processPhotos)[index] || processPhotos[index];
  return (
    <figure className={`service-process-photo ${className}`} data-visual>
      <img key={src} src={src} alt={alt} width="1440" height="960" loading="lazy" />
    </figure>
  );
}

function ServiceProcess({ heading, steps, industries, images }) {
  const [activeStep, setActiveStep] = useState(0);

  if (industries) {
    return (
      <section className="service-section service-industries" id="service-approach" aria-labelledby="service-approach-title">
        <div className="service-wrap wrap">
          <SectionHeader {...heading} label="Industries" id="service-approach-title" />
          <ul className="service-industry-grid">
            {industries.map(({ name, solutions }) => (
              <li key={name}>
                <h3>{name}</h3>
                <ul className="service-tags">{solutions.map((solution) => <li key={solution}>{solution}</li>)}</ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="service-section service-process" id="service-approach" aria-labelledby="service-approach-title">
      <div className="service-wrap wrap">
        <div className="service-process-layout">
          <div className="service-process-copy">
            <SectionHeader {...heading} label="Our Process" id="service-approach-title" />
            <ol className="service-timeline">
              {steps.map(({ step, title, description }, index) => (
                <li className="service-timeline-step" key={step}>
                  <h3>
                    <button type="button" aria-pressed={activeStep === index} onClick={() => setActiveStep(index)}>
                      <span className="service-step-number">{step}</span>
                      <span>{title}</span>
                      <span className="service-step-indicator" aria-hidden="true">↗</span>
                    </button>
                  </h3>
                  <p>{description}</p>
                  {activeStep === index && <ProcessPhoto index={index} images={images} className="service-process-photo-mobile" />}
                </li>
              ))}
            </ol>
          </div>
          <div className="service-process-visual">
            <ProcessPhoto index={activeStep} images={images} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceToolIcon({ name, icon }) {
  const [failed, setFailed] = useState(false);
  const file = localToolIcons[name];
  if (failed || !icon.startsWith('https://')) {
    return <i className={failed ? 'fas fa-code' : icon} aria-hidden="true" />;
  }
  return <img src={file ? `/home/tools/${file}.svg` : icon} alt="" width="34" height="34" loading="lazy" onError={() => setFailed(true)} />;
}

function ServiceProjects({ service }) {
  const [published, setPublished] = useState([]);
  const { slug, fallbackProjects, work, hero } = service;
  const projects = published.length ? published : fallbackProjects;

  useEffect(() => {
    let active = true;
    getProjectsByService(slug).then((data) => {
      if (active && data.length) setPublished(data);
    }).catch(() => {});
    return () => { active = false; };
  }, [slug]);

  return (
    <section className="service-section service-projects" id="service-projects" aria-labelledby="service-projects-title">
      <div className="service-wrap wrap">
        <SectionHeader {...work} label="Our Work" id="service-projects-title" />
        <div className="service-project-grid">
          {projects.map((project, index) => (
            <article className="service-project" key={project.id || `${project.name}-${index}`}>
              <div className="service-project-image" data-visual>
                <img src={project.image || hero.image} alt={project.name} width="800" height="600" loading="lazy" onError={(event) => {
                  const image = event.currentTarget;
                  if (image.getAttribute('src') !== hero.image) image.src = hero.image;
                }} />
              </div>
              <div className="service-project-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="service-tags">{(project.tags || []).map((tag, i) => <li key={`${tag}-${i}`}>{tag}</li>)}</ul>
                {project.link && <a className="service-text-link" href={project.link} target="_blank" rel="noopener noreferrer">View Project <span aria-hidden="true">↗</span></a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetail({ service }) {
  return (
    <>
      <ServiceHero hero={service.hero} />
      <nav className="service-index" aria-label="On this page">
        <div className="service-wrap">
          <a href="#service-capabilities">Capabilities</a>
          <a href="#service-approach">{service.industries ? 'Industries' : 'Process'}</a>
          <a href="#service-tools">{service.industries || service.toolItems[0].icon.startsWith('https://') ? 'Tools' : 'Services'}</a>
          <a href="#service-projects">Projects</a>
        </div>
      </nav>
      <section className="service-section service-capabilities" id="service-capabilities" aria-labelledby="service-capabilities-title">
        <div className="service-wrap wrap">
          <SectionHeader {...service.features} id="service-capabilities-title" />
          <ul className="service-feature-grid">
            {service.featureItems.map(({ icon, title, description }) => (
              <li key={title}>
                <span className="service-feature-icon" aria-hidden="true"><i className={icon} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ServiceProcess heading={service.process} steps={service.steps} industries={service.industries} images={service.processImages} />
      <section className="service-section service-tools" id="service-tools" aria-labelledby="service-tools-title">
        <div className="service-wrap wrap">
          <SectionHeader {...service.tools} id="service-tools-title" />
          <ul className="service-tool-grid">
            {service.toolItems.map(({ name, icon }) => <li key={name}><ServiceToolIcon name={name} icon={icon} /><span>{name}</span></li>)}
          </ul>
        </div>
      </section>
      <ServiceProjects service={service} />
      <CTASection variant="service" />
    </>
  );
}

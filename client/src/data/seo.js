/* Single source of truth for titles, descriptions and structured data (SEO/AEO).
   Used in the browser (components/Seo.jsx) and at build time
   (scripts/prerender-seo.mjs), so keep it free of JSX and browser APIs. */

export const SITE = {
  url: 'https://codelemontech.com',
  name: 'Code Lemon Technologies',
  alternateName: 'Code Lemon Tech',
  description:
    'Code Lemon Technologies is a Kolkata-based IT company, founded in 2022, that designs and builds websites, mobile apps, AI tools, cloud solutions and SAP services for businesses.',
  logo: '/icon-512.png',
  image: '/og-image.png',
  email: 'info@codelemontech.com',
  phones: ['+91-98314-53360', '+91-85840-75014'],
  address: {
    streetAddress: 'Sector V, Bidhannagar',
    addressLocality: 'Kolkata',
    addressRegion: 'West Bengal',
    postalCode: '700091',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/company/code-lemon-technology/',
    'https://www.facebook.com/codelemontechnologies/',
    'https://www.youtube.com/@CodeLemonTechnologies',
  ],
};

const page = (label, title, description, extra) => ({ label, title, description, ...extra });
const service = (label, title, description) => page(label, title, description, { service: true });

export const PAGES = {
  '/': page('Home', 'Code Lemon Technologies | Web, App & AI Development',
    'Code Lemon Technologies designs and builds websites, mobile apps, AI tools and cloud solutions for businesses. Based in Kolkata. Start your project today.'),
  '/services': page('Services', 'IT Services & Digital Solutions | Code Lemon Technologies',
    'Explore our IT services: web, app, ecommerce and iOS development, AI, cloud, UI/UX, branding, digital marketing, staffing and SAP consulting.'),
  '/web-development': service('Web Development', 'Web Development Company in Kolkata | Code Lemon Tech',
    'Custom, fast and responsive web applications that engage users, convert visitors and scale with your business. Talk to our web development team.'),
  '/app-development': service('App Development', 'Mobile App Development Services | Code Lemon Tech',
    'Mobile app development for iOS and Android. We turn your idea into an app that engages users and delivers a smooth experience on every device.'),
  '/ecommerce-development': service('Ecommerce Development', 'Ecommerce Website Development | Code Lemon Tech',
    'Ecommerce development for online stores that convert visitors into customers, streamline operations and scale as your sales grow.'),
  '/ios-development': service('iOS Development', 'iOS App Development Services | Code Lemon Tech',
    "Native iOS apps built with Apple's latest technologies for strong performance and a seamless experience on iPhone and iPad."),
  '/digital-reach': service('Digital Reach', 'Digital Marketing Services | Code Lemon Tech',
    'Digital marketing strategies that increase your visibility, engage your audience and convert leads into loyal customers.'),
  '/software-data-ai': service('Software Development & Data AI', 'Software, Data & AI Development | Code Lemon Tech',
    'Custom software powered by artificial intelligence, machine learning and advanced data analytics, built around your business.'),
  '/ai-services': service('AI Services', 'Custom AI Solutions & Sales Automation | Code Lemon Tech',
    'Custom AI systems for sales automation, customer insights and industry-specific needs, built to help your business grow.'),
  '/brand-identity-design': service('Logo and Brand Design', 'Logo & Brand Identity Design | Code Lemon Tech',
    'Logo and brand identity design that communicates your values, connects with your audience and makes your business recognisable.'),
  '/cloud-services': service('Cloud Services', 'Cloud Services & Solutions | Code Lemon Tech',
    'Scalable cloud services that reduce infrastructure costs, improve performance and help your team ship new ideas faster.'),
  '/staffing-solutions': service('Staffing Solutions', 'IT Staffing Solutions | Code Lemon Tech',
    'IT staffing solutions that connect your business with skilled professionals matched to the role and the work.'),
  '/uiux-design': service('UI/UX Design', 'UI/UX Design Services | Code Lemon Tech',
    'User-centred UI/UX design that is intuitive and attractive, engages your audience and improves conversions.'),
  '/sap-consulting': service('SAP Consulting & Training', 'SAP Consulting, Implementation & Training | Code Lemon Tech',
    'SAP consulting, implementation and corporate training from Code Lemon Technologies for businesses and teams working with SAP.'),
  '/industries': page('Industries', 'Industries We Serve | Code Lemon Technologies',
    'Tailored digital solutions for financial services, healthcare and other industries, turning complex challenges into scalable platforms.'),
  '/solutions': page('Solutions', 'Software Solutions We Offer | Code Lemon Technologies',
    'Software solutions for BFSI, fintech, healthcare, elearning, real estate, travel, logistics, marketplaces and more.'),
  '/products': page('Products', 'Our Products | Code Lemon Technologies',
    'Browse software products from Code Lemon Technologies and find the right fit for your business.'),
  '/projects': page('Projects', 'Our Projects & Portfolio | Code Lemon Technologies',
    'See projects delivered by Code Lemon Technologies across web, mobile, ecommerce, design and AI.'),
  '/case-studies': page('Case Studies', 'Client Case Studies | Code Lemon Technologies',
    'How we helped businesses across industries grow faster and work smarter with the right technology.'),
  '/blog': page('Blog', 'Tech Blog: Insights & Trends | Code Lemon Technologies',
    'Articles on software development, AI, cloud, design and digital growth from the Code Lemon Technologies team.'),
  '/about': page('About Us', 'About Us | Code Lemon Technologies, Kolkata',
    'Code Lemon Technologies is a Kolkata IT company founded in 2022, helping businesses transform with practical technology solutions.',
    { type: 'AboutPage' }),
  '/careers': page('Careers', 'Careers: Open Roles | Code Lemon Technologies',
    'Build your career with Code Lemon Technologies. See open roles and apply online with your resume.'),
  '/contact': page('Contact Us', 'Contact Us | Code Lemon Technologies, Kolkata',
    'Contact Code Lemon Technologies in Sector V, Kolkata. Email info@codelemontech.com or call +91 98314 53360 to discuss your project.',
    { type: 'ContactPage' }),
  '/investors': page('Investors', 'Investor Relations | Code Lemon Technologies',
    'Information for investors interested in Code Lemon Technologies and its growth plans.'),
  '/privacy': page('Privacy Policy', 'Privacy Policy | Code Lemon Technologies',
    'How Code Lemon Technologies collects, uses and protects your personal information.'),
  '/terms': page('Terms of Service', 'Terms of Service | Code Lemon Technologies',
    'The terms that apply when you use the Code Lemon Technologies website and services.'),
};

/* Routes whose content is loaded per item; the page component refines these. */
const DYNAMIC = [
  ['/blog/', 'Blog'],
  ['/case-study/', 'Case Study'],
  ['/product/', 'Product'],
];

export const absoluteUrl = (path) => new URL(path || '/', SITE.url).href;

export const normalizePath = (pathname) => pathname.replace(/\/+$/, '').toLowerCase() || '/';

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: SITE.alternateName,
  url: `${SITE.url}/`,
  logo: absoluteUrl(SITE.logo),
  image: absoluteUrl(SITE.image),
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phones[0],
  foundingDate: '2022',
  address: { '@type': 'PostalAddress', ...SITE.address },
  contactPoint: SITE.phones.map((telephone) => ({
    '@type': 'ContactPoint', contactType: 'sales', telephone, email: SITE.email,
  })),
  sameAs: SITE.sameAs,
};

const website = {
  '@type': 'WebSite', '@id': SITE_ID, url: `${SITE.url}/`, name: SITE.name,
  alternateName: SITE.alternateName, publisher: { '@id': ORG_ID }, inLanguage: 'en',
};

const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], index) => ({
    '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(path),
  })),
});

/* Returns everything the <head> needs for a path. `overrides` comes from detail
   pages: { title, description, image, type: 'article', article, faqs, noindex }. */
export function getSeo(pathname, overrides = {}) {
  const path = normalizePath(pathname);
  const known = PAGES[path];
  const dynamic = DYNAMIC.find(([prefix]) => path.startsWith(prefix));
  const isAdmin = path === '/admin' || path.startsWith('/admin/');
  const noindex = overrides.noindex || isAdmin || (!known && !dynamic);

  const fallbackTitle = isAdmin ? 'Admin' : dynamic ? dynamic[1] : 'Page Not Found';
  const title = overrides.title || known?.title || `${fallbackTitle} | ${SITE.name}`;
  const description = overrides.description || known?.description || SITE.description;
  const url = absoluteUrl(path);
  const image = absoluteUrl(overrides.image || SITE.image);

  let jsonLd = null;
  if (!noindex) {
    const label = known?.label || overrides.label || dynamic?.[1];
    const trail = [['Home', '/']];
    if (known?.service) trail.push(['Services', '/services']);
    if (path.startsWith('/blog/')) trail.push(['Blog', '/blog']);
    if (path.startsWith('/case-study/')) trail.push(['Case Studies', '/case-studies']);
    if (path.startsWith('/product/')) trail.push(['Products', '/products']);
    if (path !== '/') trail.push([label, path]);

    const graph = [
      organization,
      website,
      {
        '@type': known?.type || 'WebPage', '@id': `${url}#webpage`, url, name: title,
        description, isPartOf: { '@id': SITE_ID }, about: { '@id': ORG_ID }, inLanguage: 'en',
      },
    ];
    if (trail.length > 1) graph.push(breadcrumbs(trail));
    if (known?.service) {
      graph.push({
        '@type': 'Service', name: known.label, serviceType: known.label, description, url,
        provider: { '@id': ORG_ID },
      });
    }
    if (overrides.article) {
      graph.push({
        '@type': 'BlogPosting', headline: label, description, image, url,
        mainEntityOfPage: { '@id': `${url}#webpage` }, publisher: { '@id': ORG_ID },
        ...overrides.article,
      });
    }
    if (overrides.faqs?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: overrides.faqs.map(({ question, answer }) => ({
          '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      });
    }
    jsonLd = { '@context': 'https://schema.org', '@graph': graph };
  }

  return {
    title,
    description,
    url: noindex ? null : url,
    image,
    type: overrides.type || 'website',
    robots: noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1',
    jsonLd,
  };
}

/* [tagName, attributes, textContent] for every managed head tag except <title>. */
export function headTags(seo) {
  const meta = (key, name, content) => ['meta', { [key]: name, content }];
  const tags = [
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.robots),
    meta('property', 'og:type', seo.type),
    meta('property', 'og:site_name', SITE.name),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:image', seo.image),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', seo.image),
  ];
  if (seo.url) {
    tags.push(['link', { rel: 'canonical', href: seo.url }]);
    tags.push(meta('property', 'og:url', seo.url));
  }
  if (seo.jsonLd) {
    tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')]);
  }
  return tags;
}

/* Seed data for the blogPosts Firestore collection - the same 10 posts already
   used as static fallback data (data/blogPosts.js), converted into the current
   block-based post schema so they're editable in the admin panel's Content
   Blocks builder instead of living only as a hardcoded fallback. */

const toBlocks = (paragraphs) =>
  paragraphs.map((text, i) => ({ id: `p${i + 1}`, type: 'paragraph', html: `<p>${text}</p>` }));

const toISODate = (text) => {
  const d = new Date(text);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
};

const raw = [
  {
    title: 'Dark Patterns in Ecommerce are Rising: Here\'s How to Build Website Ethically',
    author: 'Ayan Sarkar',
    date: 'June 16, 2025',
    excerpt: 'Dark patterns manipulate e-commerce shoppers learn the 10 deceptive tactics plaguing shopping experiences and how to build ethical websites that prioritize user trust and transparency.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
    category: 'Ecommerce',
    readTime: '8 min read',
    featured: true,
    content: [
      'Dark patterns are deceptive design choices baked into a website\'s user interface that trick shoppers into taking actions they wouldn\'t otherwise choose — subscribing to a newsletter, adding insurance to a cart, or missing a cancellation button hidden in plain sight. As e-commerce competition intensifies, more brands are leaning on these tactics to squeeze out short-term conversion gains, often at the cost of long-term trust.',
      'The most common dark patterns fall into a few recognizable buckets: forced continuity (free trials that silently convert to paid subscriptions), confirmshaming (guilt-tripping copy on decline buttons), hidden costs revealed only at checkout, and countdown timers that reset every time you reload the page. Each of these erodes the confidence a shopper has in a brand, and regulators are increasingly taking notice.',
      'Building ethically doesn\'t mean sacrificing conversion. Transparent pricing, clear opt-in flows, and honest urgency (only using scarcity messaging when it\'s actually true) consistently outperform manipulative patterns once you measure return customers and lifetime value rather than a single checkout event.',
      'At Code Lemon Technologies, every e-commerce build we ship goes through a dark-pattern audit as part of QA — checking cart flows, subscription toggles, and cancellation paths against the same standards we\'d want as shoppers ourselves. It\'s a small process addition that pays off in trust, repeat purchases, and fewer chargebacks down the line.'
    ]
  },
  {
    title: 'How to Build Topical Authority with E-E-A-T to Boost Rankings',
    author: 'Atanu Sarkar',
    date: 'October 27, 2025',
    excerpt: 'Learn how to establish topical authority using E-E-A-T principles to improve your search engine rankings and build trust with your audience.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    category: 'SEO',
    readTime: '6 min read',
    featured: false,
    content: [
      'Google\'s E-E-A-T framework — Experience, Expertise, Authoritativeness, and Trustworthiness — has become the backbone of how search quality raters, and increasingly the algorithm itself, evaluate content. Topical authority is what happens when a site consistently demonstrates all four signals across a connected cluster of content rather than a single standout page.',
      'Building it starts with a content map: identify the core topic your business genuinely has expertise in, then branch into every reasonable subtopic a searcher might need. Interlink these pieces deliberately so both users and crawlers can see the depth of coverage.',
      'Experience is the newest addition to the framework, and it rewards first-hand accounts — case studies, screenshots, original data — over generic, rewritten summaries. Pairing that experience with credentialed authorship and transparent sourcing is what separates a page that ranks from one that stalls on page two.'
    ]
  },
  {
    title: 'Vibe Coding vs Custom Web Development? Choose Creativity, Not AI',
    author: 'Atanu Sarkar',
    date: 'October 22, 2025',
    excerpt: 'Explore the differences between AI-powered coding and custom web development, and why creativity and human expertise still matter.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    category: 'Web Development',
    readTime: '7 min read',
    featured: false,
    content: [
      '"Vibe coding" — describing intent in natural language and letting an AI tool scaffold the implementation — has made it faster than ever to get a prototype online. For simple, templated sites, that speed is a genuine win. But speed and correctness are not the same thing, and neither is speed and craft.',
      'Custom development still wins where it always has: performance budgets, accessibility compliance, unusual business logic, and design systems that need to scale across dozens of pages without drifting into inconsistency. AI-generated code is a strong first draft, not a finished product.',
      'The teams getting the most value right now treat AI tools as accelerators inside a human-led process — using them to skip boilerplate while a developer still owns architecture, review, and the judgment calls that a prompt can\'t make on its own.'
    ]
  },
  {
    title: 'Why You Should Hire a CRO Agency Instead of Doing It Yourself',
    author: 'Atanu Sarkar',
    date: 'September 24, 2025',
    excerpt: 'Discover the benefits of working with a conversion rate optimization agency and why DIY approaches often fall short.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
    category: 'Marketing',
    readTime: '5 min read',
    featured: false,
    content: [
      'Conversion rate optimization looks simple from the outside — change a button color, run an A/B test, watch the numbers go up. In practice, most in-house teams run tests without enough traffic to reach statistical significance, or they test the wrong variable entirely because they\'re guessing instead of working from research.',
      'A dedicated CRO agency brings a repeatable process: qualitative research (session recordings, heatmaps, user interviews), a prioritized hypothesis backlog, and the statistical rigor to know when a test result is real versus noise. That process is the actual product, not any single winning variant.',
      'The ROI case is straightforward once you account for opportunity cost — the traffic a business is already paying to acquire converts better, without needing to spend more on acquisition.'
    ]
  },
  {
    title: 'What Makes the Best Content Marketing Agencies: The SCALE Framework',
    author: 'Atanu Sarkar',
    date: 'September 18, 2025',
    excerpt: 'Learn about the SCALE framework that defines the best content marketing agencies and how to choose the right partner.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    category: 'Content Marketing',
    readTime: '9 min read',
    featured: false,
    content: [
      'Strategy, Content quality, Audience insight, Link-worthy assets, and Execution consistency — SCALE is a simple lens for evaluating whether a content marketing partner will actually move the needle or just produce word count.',
      'Strategy comes first because content without a distribution and business-goal plan behind it rarely survives past the first quarterly review. The best agencies present a content calendar tied directly to pipeline stages, not just search volume.',
      'Execution consistency is the most underrated of the five — brands that publish reliably, even at a modest cadence, compound their authority far faster than brands that publish in bursts and go quiet for months at a time.'
    ]
  },
  {
    title: '2,800 Elephants Saved by AI-Based Warning System - Can India\'s AI Do More?',
    author: 'Atanu Sarkar',
    date: 'September 10, 2025',
    excerpt: 'Explore how AI technology is being used to protect wildlife and what more can be done with AI in India.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    category: 'AI & Technology',
    readTime: '10 min read',
    featured: false,
    content: [
      'Human-elephant conflict has long been one of India\'s most persistent conservation and public safety challenges, with early-warning systems historically relying on manual patrols and community reporting. A new generation of AI-based acoustic and thermal-imaging sensors is changing that equation, reportedly contributing to the protection of thousands of elephants and countless human lives in high-conflict corridors.',
      'These systems work by fusing sensor data — seismic vibration, infrared imaging, and audio classification models trained to recognize elephant movement — and pushing real-time alerts to nearby villages and forest departments minutes before an animal enters a populated area.',
      'The bigger opportunity is replication: the same sensor-fusion approach used for elephant corridors could extend to other conflict-prone species, and India\'s growing AI infrastructure investment makes that scale-up increasingly realistic in the next few years.'
    ]
  },
  {
    title: 'How To Collect Product Ratings And Reviews For Your Shopify Store',
    author: 'Atanu Sarkar',
    date: 'September 12, 2025',
    excerpt: 'A comprehensive guide on collecting and managing product ratings and reviews to boost your Shopify store\'s credibility.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    category: 'Ecommerce',
    readTime: '6 min read',
    featured: false,
    content: [
      'Reviews remain one of the highest-leverage trust signals on any product page, but collection rates stay low unless the ask is timed and framed well. Post-delivery email flows triggered a few days after a package arrives — not immediately at checkout — consistently outperform generic "leave a review" blasts.',
      'Incentivizing reviews (a small discount on the next order, entry into a giveaway) increases volume, but should be paired with verified-purchase badges so the incentive doesn\'t undermine credibility.',
      'On Shopify specifically, syncing reviews into product schema markup gives star ratings a shot at showing up directly in search results — a meaningful click-through-rate lift that most stores leave on the table.'
    ]
  },
  {
    title: 'CEO vs SEO: The Ultimate Battle for Web Traffic Dominance',
    author: 'Atanu Sarkar',
    date: 'September 6, 2025',
    excerpt: 'Understanding the relationship between CEO decisions and SEO strategies in driving web traffic and business growth.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    category: 'SEO',
    readTime: '8 min read',
    featured: false,
    content: [
      'SEO teams and executive leadership often speak different languages — one tracks rankings and organic sessions, the other tracks revenue and quarterly targets. The friction usually isn\'t about SEO\'s value, it\'s about translation: SEO initiatives rarely get framed in terms a CEO actually budgets against.',
      'The fix is reporting that ties organic performance directly to pipeline and revenue attribution, not just traffic volume. A CEO who sees SEO as a demand-generation channel with a measurable payback period will fund it like one.',
      'Conversely, SEO leads who understand the business\'s actual growth priorities — not just search volume opportunities — win more internal buy-in and larger, more durable budgets over time.'
    ]
  },
  {
    title: 'Top 4 Digital Transformation & Solutions Powering Real Estate Startups',
    author: 'Ayan Sarkar',
    date: 'August 26, 2025',
    excerpt: 'Discover the key digital transformation solutions that are revolutionizing the real estate industry and powering startup success.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
    category: 'Real Estate',
    readTime: '7 min read',
    featured: false,
    content: [
      'Real estate has historically lagged behind other industries in digital adoption, which has created an unusually wide opening for startups willing to modernize the buying, selling, and management experience end to end.',
      'Four solutions are consistently showing up in the fastest-growing real estate startups: virtual and 3D property tours that cut down wasted in-person showings, AI-assisted valuation models that price listings more accurately than traditional comps alone, CRM platforms purpose-built for long, multi-touch buying cycles, and embedded fintech that lets buyers pre-qualify for financing inside the same product they\'re browsing listings on.',
      'The common thread across all four is reducing friction at the exact moments where real estate transactions traditionally stall — scheduling, valuation uncertainty, and financing — rather than digitizing the industry for its own sake.'
    ]
  },
  {
    title: 'AI Chatbots Out of Control: What You Need to Know!',
    author: 'Atanu Sarkar',
    date: 'August 19, 2025',
    excerpt: 'Learn about the challenges and opportunities with AI chatbots and how to implement them effectively for your business.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
    category: 'AI & Technology',
    readTime: '9 min read',
    featured: false,
    content: [
      'As businesses rush to deploy AI chatbots for support and sales, a growing number of high-profile incidents — bots hallucinating policies, agreeing to discounts that were never approved, or simply going off-script in ways that damage brand trust — have made "AI out of control" a real operational risk, not just a headline.',
      'Most of these failures trace back to the same root cause: chatbots deployed without hard guardrails, given open-ended instructions instead of scoped, tool-restricted access to actual business systems and policies.',
      'The businesses getting real value from chatbots treat them the way they\'d treat a new employee — clear boundaries, escalation paths to a human for edge cases, and ongoing monitoring of transcripts to catch drift before it becomes a public incident.'
    ]
  }
];

export const blogPostsSeed = raw.map(({ content, date, ...post }) => ({
  ...post,
  subtitle: '',
  metaTitle: '',
  metaDescription: '',
  contentBlocks: toBlocks(content),
  faqs: [],
  authorImage: '',
  imageFit: 'fill',
  date: toISODate(date),
  slug: '',
  published: true,
}));

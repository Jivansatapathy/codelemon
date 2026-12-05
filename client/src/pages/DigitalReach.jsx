import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "digital-reach",
  hero: {
    "label": "Digital Reach",
    "title": "Expand Your Digital Presence And Reach More Customers",
    "description": "Drive growth with comprehensive digital marketing strategies that increase visibility, engage audiences, and convert leads into loyal customers.",
    "actions": [
      {
        "to": "/contact",
        "label": "Get Started Today"
      },
      {
        "to": "/case-studies",
        "label": "View Our Work"
      }
    ],
    "stats": [
      {
        "value": "500+",
        "label": "Campaigns Managed"
      },
      {
        "value": "300%",
        "label": "Avg. Traffic Growth"
      },
      {
        "value": "5X",
        "label": "ROI Improvement"
      }
    ],
    "image": "/services/digital-reach.webp",
    "imageAlt": "A laptop displaying a marketing analytics dashboard",
    "tone": "sage",
    "animation": "/Lottie/PFDIGITAL.json"
  },
  features: {"title":"Why Choose Our Digital Marketing Services?","description":"We combine data-driven strategies with creative execution to deliver marketing campaigns that drive real results."},
  process: {"title":"How We Expand Your Digital Reach","description":"A proven methodology that ensures quality, transparency, and successful campaign delivery."},
  tools: {"title":"Platforms & Tools We Use","description":"We leverage industry-leading marketing platforms and analytics tools to maximize your digital reach."},
  work: {"title":"Featured Projects","description":"Explore some of our successful digital marketing campaigns that have transformed businesses."},
  featureItems: [
    {
      icon: 'fas fa-search',
      title: 'SEO Optimization',
      description: 'Improve your search engine rankings and drive organic traffic with proven SEO strategies.'
    },
    {
      icon: 'fas fa-share-alt',
      title: 'Social Media Marketing',
      description: 'Build your brand presence and engage audiences across all major social media platforms.'
    },
    {
      icon: 'fas fa-bullhorn',
      title: 'PPC Advertising',
      description: 'Maximize ROI with targeted pay-per-click campaigns on Google, Facebook, and LinkedIn.'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Marketing',
      description: 'Nurture leads and drive conversions with personalized, automated email campaigns.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Analytics & Reporting',
      description: 'Track performance with comprehensive analytics and data-driven insights.'
    },
    {
      icon: 'fas fa-users',
      title: 'Content Marketing',
      description: 'Create valuable content that attracts, engages, and converts your target audience.'
    }
  ],
  steps: [
    {
      step: '01',
      title: 'Strategy Development',
      description: 'We analyze your market, competitors, and goals to create a comprehensive digital marketing strategy.'
    },
    {
      step: '02',
      title: 'Campaign Planning',
      description: 'We design multi-channel campaigns tailored to your audience and business objectives.'
    },
    {
      step: '03',
      title: 'Execution & Optimization',
      description: 'We launch campaigns, monitor performance, and continuously optimize for better results.'
    },
    {
      step: '04',
      title: 'Growth & Scaling',
      description: 'We scale successful campaigns and expand your digital reach across new channels and markets.'
    }
  ],
  toolItems: [
    { name: 'Google Analytics', icon: 'https://cdn.simpleicons.org/googleanalytics' },
    { name: 'Google Ads', icon: 'https://cdn.simpleicons.org/googleads' },
    { name: 'Facebook', icon: 'https://cdn.simpleicons.org/facebook' },
    { name: 'LinkedIn', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/linkedin/linkedin-original.svg' },
    { name: 'HubSpot', icon: 'https://cdn.simpleicons.org/hubspot' },
    { name: 'Mailchimp', icon: 'https://cdn.simpleicons.org/mailchimp' }
  ],
  fallbackProjects: [
    {
      name: 'SEO Campaign Success',
      description: 'Increased organic traffic by 300% and improved search rankings for competitive keywords.',
      tags: ['SEO', 'Content Marketing', 'Link Building', 'Analytics'],
      image: '/services/projects/photo-1551288049-bebda4e38f71.webp'
    },
    {
      name: 'Social Media Growth',
      description: 'Grew social media following by 500% and increased engagement rates across all platforms.',
      tags: ['Social Media', 'Content Strategy', 'Community Management', 'Influencer Marketing'],
      image: '/services/projects/photo-1611162617474-5b21e879e113.webp'
    },
    {
      name: 'PPC Campaign Optimization',
      description: 'Reduced cost-per-acquisition by 40% while increasing conversion rates and ROI.',
      tags: ['Google Ads', 'Facebook Ads', 'Analytics', 'Conversion Optimization'],
      image: '/services/projects/photo-1460925895917-afdab827c52f.webp'
    },
    {
      name: 'Content Marketing Strategy',
      description: 'Developed content strategy that generated 10,000+ monthly visitors and 200+ leads.',
      tags: ['Content Strategy', 'Blog Writing', 'Email Marketing', 'Marketing Automation'],
      image: '/services/projects/photo-1451187580459-43490279c0fa.webp'
    },
    {
      name: 'Brand Awareness Campaign',
      description: 'Increased brand recognition by 250% through multi-channel marketing campaigns.',
      tags: ['Brand Strategy', 'PR', 'Influencer Marketing', 'Event Marketing'],
      image: '/services/projects/photo-1552664730-d307ca884978.webp'
    },
    {
      name: 'Email Marketing Success',
      description: 'Achieved 25% open rates and 5% click-through rates with personalized email campaigns.',
      tags: ['Email Marketing', 'Marketing Automation', 'A/B Testing', 'CRM Integration'],
      image: '/services/projects/photo-1551434678-e076c223a692.webp'
    }
  ],
};

export default function DigitalReach() {
  return <ServiceDetail service={service} />;
}

import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "web-development",
  hero: {
    "label": "Web Development",
    "title": "Build Powerful Web Solutions That Drive Business Growth",
    "description": "Transform your digital presence with custom web applications that engage users, convert visitors, and scale with your business.",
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
        "label": "Websites Delivered"
      },
      {
        "value": "98%",
        "label": "Client Satisfaction"
      },
      {
        "value": "24/7",
        "label": "Support"
      }
    ],
    "image": "/home/studio.webp",
    "imageAlt": "A developer’s desk with a laptop displaying code",
    "tone": "sage",
    "animation": "/Lottie/web%20design%20Lottie%20animation.json"
  },
  features: {"title":"Why Choose Our Web Development Services?","description":"We combine cutting-edge technology with strategic thinking to deliver web solutions that exceed expectations and drive measurable results."},
  process: {"title":"How We Build Your Web Solution","description":"A proven methodology that ensures quality, transparency, and successful project delivery."},
  tools: {"title":"Technologies We Use","description":"We leverage the latest and most reliable technologies to build robust web solutions."},
  work: {"title":"Featured Projects","description":"Explore some of our successful web development projects that have transformed businesses."},
  featureItems: [
    {
      icon: 'fas fa-bolt',
      title: 'Lightning Fast Performance',
      description: 'Optimized code and modern architecture ensure your website loads in milliseconds, keeping visitors engaged.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Fully Responsive Design',
      description: 'Seamless experience across all devices - desktop, tablet, and mobile with pixel-perfect responsiveness.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Enterprise-Grade Security',
      description: 'Advanced security measures including SSL encryption, secure authentication, and regular security audits.'
    },
    {
      icon: 'fas fa-palette',
      title: 'Custom UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed to convert visitors into customers with exceptional user experience.'
    },
    {
      icon: 'fas fa-search',
      title: 'SEO Optimized',
      description: 'Built with SEO best practices to help your website rank higher and attract organic traffic.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Scalable Architecture',
      description: 'Future-proof solutions that grow with your business, handling increased traffic and functionality.'
    }
  ],
  steps: [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your business goals, target audience, and requirements to create a comprehensive development strategy.'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Our designers create wireframes and prototypes, ensuring the design aligns with your brand and user expectations.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'Expert developers build your website using cutting-edge technologies, with rigorous testing at every stage.'
    },
    {
      step: '04',
      title: 'Launch & Optimization',
      description: 'We deploy your website and continuously monitor performance, making optimizations for maximum impact.'
    }
  ],
  toolItems: [
    { name: 'React', icon: 'https://cdn.simpleicons.org/react' },
    { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs' },
    { name: 'Vue.js', icon: 'https://cdn.simpleicons.org/vuedotjs' },
    { name: 'Angular', icon: 'https://cdn.simpleicons.org/angular' },
    { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs' },
    { name: 'WordPress', icon: 'https://cdn.simpleicons.org/wordpress' }
  ],
  processImages: [
    ['/services/web-development/process-1.webp', 'Discovery & Planning'],
    ['/services/web-development/process-2.webp', 'Design & Prototyping'],
    ['/services/web-development/process-3.webp', 'Development & Testing'],
    ['/services/web-development/process-4.webp', 'Launch & Optimization']
  ],
  fallbackProjects: [
    {
      name: 'E-Commerce Platform',
      description: 'A full-featured online marketplace with advanced payment integration and inventory management.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '/services/web-development/e-commerce-platform.webp'
    },
    {
      name: 'SaaS Dashboard',
      description: 'Enterprise-grade analytics dashboard with real-time data visualization and reporting.',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Chart.js'],
      image: '/services/web-development/saas-dashboard.webp'
    },
    {
      name: 'Healthcare Portal',
      description: 'Secure patient management system with HIPAA compliance and telemedicine capabilities.',
      tags: ['Vue.js', 'Python', 'Django', 'AWS'],
      image: '/services/web-development/healthcare-portal.webp'
    },
    {
      name: 'FinTech Application',
      description: 'Modern banking solution with multi-currency support and advanced security features.',
      tags: ['Angular', 'Java', 'Spring Boot', 'Redis'],
      image: '/services/web-development/fintech-application.webp'
    },
    {
      name: 'Real Estate Platform',
      description: 'Comprehensive property listing and management system with virtual tour integration.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB'],
      image: '/services/web-development/real-estate-platform.webp'
    },
    {
      name: 'Education LMS',
      description: 'Learning management system with course creation, student tracking, and assessment tools.',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      image: '/services/web-development/education-lms.webp'
    }
  ],
};

export default function WebDevelopment() {
  return <ServiceDetail service={service} />;
}

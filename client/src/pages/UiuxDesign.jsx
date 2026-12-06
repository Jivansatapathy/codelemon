import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "uiux-design",
  hero: {
    "label": "UI/UX Design",
    "title": "Design Exceptional User Experiences That Convert & Delight",
    "description": "Create intuitive, beautiful, and user-centered designs that engage your audience, improve conversions, and drive business growth.",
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
        "value": "400+",
        "label": "Projects Designed"
      },
      {
        "value": "97%",
        "label": "Client Satisfaction"
      },
      {
        "value": "+60%",
        "label": "Avg. Conversion Lift"
      }
    ],
    "image": "/home/design.webp",
    "imageAlt": "An interface wireframe being sketched on a tablet",
    "tone": "sand",
    "animation": "/Lottie/UIUX%20Designer.json"
  },
  features: {"title":"Why Choose Our UI/UX Design Services?","description":"We combine user research, strategic thinking, and creative excellence to design experiences that users love and businesses need."},
  process: {"title":"How We Design Your User Experience","description":"A proven design methodology that ensures user satisfaction, business alignment, and measurable results."},
  tools: {"title":"Our UI/UX Design Services","description":"Comprehensive design services from research to implementation."},
  work: {"title":"Featured UI/UX Design Projects","description":"Explore some of our successful design projects that have improved user experience and business metrics."},
  featureItems: [
    { icon: 'fas fa-users', title: 'User-Centered Design', description: 'We prioritize user needs through extensive research, testing, and iterative design processes.' },
    { icon: 'fas fa-mobile-alt', title: 'Responsive & Adaptive', description: 'Seamless experiences across all devices with designs that adapt beautifully to any screen size.' },
    { icon: 'fas fa-bolt', title: 'Fast & Intuitive', description: 'Optimized user flows and interactions that reduce friction and improve conversion rates.' },
    { icon: 'fas fa-palette', title: 'Beautiful Visual Design', description: 'Stunning interfaces that balance aesthetics with functionality, creating memorable user experiences.' },
    { icon: 'fas fa-chart-line', title: 'Data-Driven Decisions', description: 'Design decisions backed by user research, analytics, and A/B testing for measurable results.' },
    { icon: 'fas fa-shield-alt', title: 'Accessibility First', description: 'Inclusive designs that meet WCAG standards, ensuring usability for all users regardless of abilities.' }
  ],
  steps: [
    { step: '01', title: 'Research & Discovery', description: 'We conduct user research, competitor analysis, and stakeholder interviews to understand goals and user needs.' },
    { step: '02', title: 'Design & Prototyping', description: 'We create wireframes, user flows, and interactive prototypes that bring your vision to life.' },
    { step: '03', title: 'Testing & Iteration', description: 'We test designs with real users, gather feedback, and iterate to ensure optimal user experience.' },
    { step: '04', title: 'Implementation & Handoff', description: 'We provide detailed design specifications, assets, and design systems ready for development.' }
  ],
  toolItems: [
    { name: 'User Research', icon: 'fas fa-search' },
    { name: 'Wireframing', icon: 'fas fa-drafting-compass' },
    { name: 'Prototyping', icon: 'fas fa-cube' },
    { name: 'Visual Design', icon: 'fas fa-paint-brush' },
    { name: 'Usability Testing', icon: 'fas fa-vial' },
    { name: 'Design Systems', icon: 'fas fa-layer-group' }
  ],
  processImages: [
    ['/services/uiux-design/process-1.webp', 'Research & Discovery'],
    ['/services/uiux-design/process-2.webp', 'Design & Prototyping'],
    ['/services/uiux-design/process-3.webp', 'Testing & Iteration'],
    ['/services/uiux-design/process-4.webp', 'Implementation & Handoff']
  ],
  fallbackProjects: [
    {
      name: 'E-Commerce Mobile App UI/UX',
      description: 'A comprehensive UI/UX redesign for a mobile e-commerce app that resulted in a 60% increase in conversion rates, reducing cart abandonment by 45% through extensive user research and A/B testing.',
      tags: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'A/B Testing'],
      image: '/services/uiux-design/e-commerce-mobile-app-ui-ux.webp'
    },
    {
      name: 'SaaS Dashboard UX Redesign',
      description: 'A data-driven dashboard redesign that improved user task completion time by 45% through improved information architecture, intuitive data visualization, and streamlined workflows.',
      tags: ['UX Audit', 'Information Architecture', 'Visual Design', 'Design System', 'Data Visualization'],
      image: '/services/uiux-design/saas-dashboard-ux-redesign.webp'
    },
    {
      name: 'Healthcare Patient Portal Design',
      description: 'An accessible, WCAG 2.1 AA-compliant patient portal design that simplifies medical record access and appointment scheduling, resulting in a 50% reduction in support calls.',
      tags: ['Accessibility Design', 'User Testing', 'Responsive Design', 'Design System', 'WCAG Compliance'],
      image: '/services/uiux-design/healthcare-patient-portal-design.webp'
    },
    {
      name: 'FinTech Mobile Banking UI',
      description: 'A secure and intuitive mobile banking app design balancing security requirements with user experience, featuring biometric authentication flows. Achieved a 4.8-star app store rating.',
      tags: ['User Journey Mapping', 'Security UX', 'Prototyping', 'Usability Testing', 'Security Design'],
      image: '/services/uiux-design/fintech-mobile-banking-ui.webp'
    },
    {
      name: 'Education Platform UI Design',
      description: 'An engaging learning platform design with gamification elements and progress tracking, increasing student engagement by 70% and course completion rates by 55%.',
      tags: ['Gamification Design', 'User Research', 'Interactive Prototypes', 'A/B Testing', 'Learning UX'],
      image: '/services/uiux-design/education-platform-ui-design.webp'
    },
    {
      name: 'Real Estate Web App UI',
      description: 'A property search platform design with advanced filtering, virtual tours, and a streamlined booking process, increasing property inquiries by 80%.',
      tags: ['Information Architecture', 'Visual Design', 'Prototyping', 'User Testing', 'Property UX'],
      image: '/services/uiux-design/real-estate-web-app-ui.webp'
    }
  ],
};

export default function UiuxDesign() {
  return <ServiceDetail service={service} />;
}

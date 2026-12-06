import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "staffing-solutions",
  hero: {
    "label": "Staffing Solutions",
    "title": "Find The Right Talent To Drive Your Success",
    "description": "Connect with top-tier professionals through our comprehensive staffing solutions that match talent with opportunity.",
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
        "value": "1000+",
        "label": "Placements Made"
      },
      {
        "value": "92%",
        "label": "Retention Rate"
      },
      {
        "value": "30 Days",
        "label": "Avg. Time to Fill"
      }
    ],
    "image": "/services/staffing-solutions.webp",
    "imageAlt": "Colleagues collaborating around a table",
    "tone": "sand",
    "animation": "/Lottie/Test.json"
  },
  features: {"title":"Why Choose Our Staffing Solutions?","description":"We provide comprehensive staffing services that connect businesses with exceptional talent, ensuring the right fit for long-term success."},
  process: {"title":"How We Match Talent With Opportunity","description":"A proven methodology that ensures successful placements and long-term retention."},
  tools: {"title":"Our Staffing Services","description":"Comprehensive staffing solutions tailored to your business needs."},
  work: {"title":"Featured Staffing Success Stories","description":"Explore some of our successful staffing placements that have transformed businesses."},
  featureItems: [
    { icon: 'fas fa-user-tie', title: 'Expert Talent Sourcing', description: 'Access to a vast network of pre-vetted professionals across all industries and skill levels.' },
    { icon: 'fas fa-search', title: 'Precision Matching', description: 'Advanced screening and matching process ensures the right talent for your specific needs.' },
    { icon: 'fas fa-clock', title: 'Rapid Deployment', description: 'Quick turnaround times with candidates ready to start within days, not weeks.' },
    { icon: 'fas fa-shield-alt', title: 'Verified & Vetted', description: 'Comprehensive background checks, skill assessments, and reference verification for all candidates.' },
    { icon: 'fas fa-handshake', title: 'Ongoing Support', description: 'Continuous support throughout the placement process and beyond to ensure success.' },
    { icon: 'fas fa-chart-line', title: 'Retention Focus', description: 'Proven strategies and support systems that ensure high retention rates and long-term success.' }
  ],
  steps: [
    { step: '01', title: 'Requirements Analysis', description: 'We understand your staffing needs, company culture, and specific role requirements in detail.' },
    { step: '02', title: 'Talent Sourcing & Screening', description: 'We source candidates from our network, conduct thorough screenings, and shortlist the best matches.' },
    { step: '03', title: 'Interview & Selection', description: 'We coordinate interviews, provide candidate insights, and support your decision-making process.' },
    { step: '04', title: 'Onboarding & Support', description: 'We facilitate smooth onboarding and provide ongoing support to ensure successful integration.' }
  ],
  processImages: [
    ['/services/staffing/process-1.webp', 'Team meeting to define hiring requirements'],
    ['/services/staffing/process-2.webp', 'Recruiter screening candidate documents at a laptop'],
    ['/services/staffing/process-3.webp', 'Handshake at a job interview'],
    ['/services/staffing/process-4.webp', 'Colleagues welcoming a new team member']
  ],
  toolItems: [
    { name: 'Permanent Placement', icon: 'fas fa-briefcase' },
    { name: 'Contract Staffing', icon: 'fas fa-file-contract' },
    { name: 'Executive Search', icon: 'fas fa-user-tie' },
    { name: 'IT Staff Augmentation', icon: 'fas fa-laptop-code' },
    { name: 'Remote Team Building', icon: 'fas fa-globe' },
    { name: 'Talent Consulting', icon: 'fas fa-lightbulb' }
  ],
  fallbackProjects: [
    {
      name: 'Tech Talent Acquisition Program',
      description: 'A comprehensive tech talent acquisition program that successfully placed 50+ senior developers and engineers across leading tech companies with 95% retention rate, through targeted sourcing and rigorous screening.',
      tags: ['50+ Placements', '95% Retention', '30 Days Avg. Time', 'Tech Talent'],
      image: '/services/staffing/tech-talent.webp'
    },
    {
      name: 'Executive Search Program',
      description: 'An elite executive search program for C-level placements in Fortune 500 companies with comprehensive background verification. Successfully placed 25+ executives with 100% verification.',
      tags: ['25+ Executives', '100% Verified', '60 Days Avg. Time', 'Executive Search'],
      image: '/services/staffing/executive.webp'
    },
    {
      name: 'Contract Staffing Solution',
      description: 'A flexible contract staffing solution for project-based work with seamless onboarding. Successfully deployed 200+ contractors with quick onboarding and high client satisfaction.',
      tags: ['200+ Contractors', '24/7 Support', 'Quick Onboarding', 'Contract Staffing'],
      image: '/services/staffing/contract.webp'
    },
    {
      name: 'Remote Team Building',
      description: 'A complete remote team setup service with talent sourcing, onboarding, and ongoing management. Successfully built 100+ remote teams with seamless integration and high productivity.',
      tags: ['100+ Remote Teams', 'Global Talent Pool', 'Seamless Integration', 'Remote Work'],
      image: '/services/staffing/remote.webp'
    },
    {
      name: 'IT Staff Augmentation',
      description: 'An on-demand IT professionals service for short-term projects with rapid deployment. Successfully deployed 150+ IT professionals with rapid turnaround and high satisfaction.',
      tags: ['150+ IT Professionals', '48hr Deployment', 'Expert Matching', 'IT Staffing'],
      image: '/services/staffing/it-staff.webp'
    },
    {
      name: 'Talent Pipeline Development',
      description: 'A long-term talent pipeline strategy with proactive sourcing and relationship building. Successfully built a pipeline of 500+ qualified candidates across industries and skill levels.',
      tags: ['500+ Candidates', 'Active Pipeline', 'Strategic Sourcing', 'Talent Pipeline'],
      image: '/services/staffing/pipeline.webp'
    }
  ],
};

export default function StaffingSolutions() {
  return <ServiceDetail service={service} />;
}

import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "brand-identity-design",
  hero: {
    "label": "Logo and Brand Design",
    "title": "Create Memorable Brand Identities That Stand Out",
    "description": "Transform your business with strategic brand identity design that communicates your values, connects with your audience, and drives brand recognition.",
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
        "value": "300+",
        "label": "Brands Created"
      },
      {
        "value": "95%",
        "label": "Client Satisfaction"
      },
      {
        "value": "50+",
        "label": "Industries Served"
      }
    ],
    "image": "/services/brand-identity-design.webp",
    "imageAlt": "Brand design materials and color samples",
    "tone": "sand",
    "animation": "/Lottie/Brand%20Animation.json"
  },
  features: {"title":"Why Choose Our Brand Identity Design Services?","description":"We combine strategic thinking with creative excellence to create brand identities that resonate with audiences and drive business growth."},
  process: {"title":"How We Create Your Brand Identity","description":"A proven methodology that ensures strategic alignment, creative excellence, and brand consistency."},
  tools: {"title":"Our Brand Identity Services","description":"Comprehensive brand identity solutions tailored to your business needs."},
  work: {"title":"Featured Brand Identity Projects","description":"Explore some of our successful brand identity projects that have transformed businesses."},
  featureItems: [
    { icon: 'fas fa-palette', title: 'Strategic Brand Positioning', description: 'We develop brand identities that communicate your unique value proposition and resonate with your target audience.' },
    { icon: 'fas fa-eye', title: 'Memorable Visual Identity', description: 'Create distinctive logos and visual elements that make your brand instantly recognizable and memorable.' },
    { icon: 'fas fa-book', title: 'Comprehensive Brand Guidelines', description: 'Detailed brand guidelines ensure consistent application across all touchpoints, maintaining brand integrity.' },
    { icon: 'fas fa-paint-brush', title: 'Custom Color & Typography', description: 'Carefully crafted color palettes and typography systems that reflect your brand personality and values.' },
    { icon: 'fas fa-shield-alt', title: 'Scalable Design Systems', description: 'Brand identities designed to scale across digital and print media, from business cards to billboards.' },
    { icon: 'fas fa-rocket', title: 'Market-Ready Solutions', description: 'Complete brand packages ready for immediate implementation across all marketing channels and platforms.' }
  ],
  steps: [
    { step: '01', title: 'Brand Discovery', description: 'We conduct in-depth research into your business, competitors, and target audience to define your brand strategy.' },
    { step: '02', title: 'Concept Development', description: 'Our designers create multiple brand concepts, exploring different visual directions that align with your goals.' },
    { step: '03', title: 'Design Refinement', description: 'We refine the chosen concept, perfecting every detail from logo variations to color specifications.' },
    { step: '04', title: 'Brand Guidelines & Delivery', description: 'We create comprehensive brand guidelines and deliver all assets ready for implementation across all channels.' }
  ],
  toolItems: [
    { name: 'Logo Design', icon: 'fas fa-stamp' },
    { name: 'Brand Guidelines', icon: 'fas fa-book' },
    { name: 'Color Palette', icon: 'fas fa-palette' },
    { name: 'Typography', icon: 'fas fa-font' },
    { name: 'Stationery Design', icon: 'fas fa-envelope' },
    { name: 'Packaging Design', icon: 'fas fa-box' }
  ],
  processImages: [
    ['/services/brand-identity-design/process-1.webp', 'Brand Discovery'],
    ['/services/brand-identity-design/process-2.webp', 'Concept Development'],
    ['/services/brand-identity-design/process-3.webp', 'Design Refinement'],
    ['/services/brand-identity-design/process-4.webp', 'Brand Guidelines & Delivery']
  ],
  fallbackProjects: [
    {
      name: 'Tech Startup Brand Identity',
      description: 'A complete brand identity transformation for a tech startup, including logo design, color palette, typography system, and comprehensive brand guidelines. The new identity helped establish strong brand recognition and increased brand awareness by 300%.',
      tags: ['Logo Design', 'Brand Guidelines', 'Color Palette', 'Typography', 'Icon System'],
      image: '/services/brand-identity-design/tech-startup-brand-identity.webp'
    },
    {
      name: 'E-Commerce Brand Identity System',
      description: 'A comprehensive brand identity system for an online marketplace with cohesive visual language across all touchpoints, emphasizing trust, quality, and customer-centric values.',
      tags: ['Logo Suite', 'Brand System', 'Packaging Design', 'Marketing Materials', 'Brand Voice'],
      image: '/services/brand-identity-design/e-commerce-brand-identity-system.webp'
    },
    {
      name: 'Healthcare Brand Refresh',
      description: 'A modern brand identity refresh for a healthcare organization that builds trust and communicates professionalism. The refresh improved brand perception and increased patient trust scores by 40%.',
      tags: ['Logo Redesign', 'Brand Guidelines', 'Stationery Design', 'Digital Assets', 'Brand Refresh'],
      image: '/services/brand-identity-design/healthcare-brand-refresh.webp'
    },
    {
      name: 'Fashion Brand Identity',
      description: 'A luxury fashion brand identity with sophisticated typography and elegant color schemes, successfully positioning the brand in the premium market segment and increasing brand value by 250%.',
      tags: ['Logo Design', 'Brand Book', 'Pattern Design', 'Merchandise Design', 'Luxury Branding'],
      image: '/services/brand-identity-design/fashion-brand-identity.webp'
    },
    {
      name: 'Food & Beverage Branding',
      description: 'A vibrant brand identity for a food company with appetizing visuals and memorable packaging design. The new identity increased product recognition and boosted sales by 35%.',
      tags: ['Logo Design', 'Packaging', 'Label Design', 'Brand Guidelines', 'Food Branding'],
      image: '/services/brand-identity-design/food-beverage-branding.webp'
    },
    {
      name: 'SaaS Company Brand Identity',
      description: 'A tech-forward brand identity for a SaaS platform with modern aesthetics and a scalable design system, establishing a strong brand presence in the competitive SaaS market.',
      tags: ['Logo Suite', 'Brand System', 'Icon Library', 'Marketing Templates', 'SaaS Branding'],
      image: '/services/brand-identity-design/saas-company-brand-identity.webp'
    }
  ],
};

export default function BrandIdentityDesign() {
  return <ServiceDetail service={service} />;
}

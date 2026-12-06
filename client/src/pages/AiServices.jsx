import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "ai-services",
  hero: {
    "label": "AI Services",
    "title": "Custom AI Solutions for Sales & Beyond",
    "description": "Transform your business with intelligent AI systems tailored for sales automation, customer insights, and industry-specific solutions. We build custom AI that drives growth across multiple industries.",
    "actions": [
      {
        "to": "/contact",
        "label": "Get Started"
      },
      {
        "to": "/case-studies",
        "label": "View Case Studies"
      }
    ],
    "stats": [],
    "image": "/services/ai-services.webp",
    "imageAlt": "A visual illustration of artificial intelligence",
    "tone": "sage",
    "animation": "/Lottie/Assistant-Bot.json"
  },
  features: {"title":"Why Choose Our AI Services","description":"We deliver cutting-edge AI solutions that solve real business problems and drive measurable results."},
  process: {"title":"AI Solutions for Every Industry","description":"From sales automation to healthcare diagnostics, we build custom AI solutions tailored to your industry needs."},
  tools: {"title":"Our AI Technology Stack","description":"We leverage the latest AI technologies and frameworks to build powerful, scalable solutions."},
  work: {"title":"AI Projects We've Built","description":"Explore some of our successful AI implementations across different industries."},
  featureItems: [
    { icon: 'fas fa-brain', title: 'Custom AI Solutions', description: 'Tailored AI systems designed specifically for your business needs, from sales automation to predictive analytics.' },
    { icon: 'fas fa-chart-line', title: 'Sales Intelligence', description: 'AI-powered sales tools that predict customer behavior, optimize pricing, and automate lead qualification.' },
    { icon: 'fas fa-comments', title: 'AI Chatbot Development', description: 'Intelligent conversational AI chatbots that provide 24/7 customer support, answer queries, and automate customer interactions.' },
    { icon: 'fas fa-magic', title: 'Generative AI Development', description: 'Build powerful generative AI applications for content creation, image generation, text synthesis, and creative automation.' },
    { icon: 'fas fa-industry', title: 'Industry-Specific AI', description: 'Specialized AI solutions for healthcare, retail, finance, manufacturing, and more industries.' },
    { icon: 'fas fa-robot', title: 'Intelligent Automation', description: 'Automate repetitive tasks, streamline workflows, and enhance decision-making with smart AI systems.' },
    { icon: 'fas fa-database', title: 'Data-Driven Insights', description: 'Transform your data into actionable insights with advanced machine learning and predictive analytics.' },
    { icon: 'fas fa-eye', title: 'Computer Vision Solutions', description: 'Advanced image and video analysis systems for object detection, facial recognition, and visual content understanding.' },
    { icon: 'fas fa-language', title: 'Natural Language Processing', description: 'NLP solutions for sentiment analysis, language translation, text summarization, and intelligent document processing.' },
    { icon: 'fas fa-chart-bar', title: 'Predictive Analytics', description: 'Forecast trends, predict outcomes, and make data-driven decisions with advanced predictive modeling and analytics.' },
    { icon: 'fas fa-cog', title: 'Machine Learning Models', description: 'Custom ML model development, training, and deployment for classification, regression, clustering, and recommendation systems.' },
    { icon: 'fas fa-shield-alt', title: 'Secure & Compliant', description: 'Enterprise-grade security and compliance with industry standards including GDPR, HIPAA, and SOC 2.' }
  ],
  industries: [
    { name: 'Sales & Marketing', solutions: ['Lead Scoring & Qualification', 'Customer Behavior Prediction', 'Dynamic Pricing Optimization', 'Chatbot & Virtual Assistants', 'Sales Forecasting', 'Email Campaign Optimization'] },
    { name: 'Healthcare', solutions: ['Medical Image Analysis', 'Drug Discovery Support', 'Patient Risk Assessment', 'Diagnostic Assistance', 'Treatment Recommendations', 'Healthcare Chatbots'] },
    { name: 'Retail & E-commerce', solutions: ['Inventory Optimization', 'Demand Forecasting', 'Personalized Recommendations', 'Price Optimization', 'Fraud Detection', 'Customer Service Automation'] },
    { name: 'Finance & Banking', solutions: ['Fraud Detection', 'Credit Risk Assessment', 'Algorithmic Trading', 'Customer Service AI', 'Regulatory Compliance', 'Anomaly Detection'] },
    { name: 'Manufacturing', solutions: ['Predictive Maintenance', 'Quality Control', 'Supply Chain Optimization', 'Production Planning', 'Defect Detection', 'Energy Management'] },
    { name: 'Education', solutions: ['Personalized Learning', 'Automated Grading', 'Student Performance Prediction', 'Content Recommendation', 'Virtual Tutors', 'Learning Analytics'] },
    { name: 'Automotive', solutions: ['Autonomous Vehicle Systems', 'Predictive Maintenance', 'Quality Control & Inspection', 'Supply Chain Optimization', 'Customer Service AI', 'Vehicle Diagnostics'] },
    { name: 'FinTech', solutions: ['Algorithmic Trading', 'Risk Assessment Models', 'Fraud Detection Systems', 'Credit Scoring AI', 'Payment Processing AI', 'Regulatory Compliance Automation'] },
    { name: 'Real Estate', solutions: ['Property Valuation AI', 'Market Trend Analysis', 'Lead Qualification & Scoring', 'Virtual Property Tours', 'Price Prediction Models', 'Customer Matching Systems'] },
    { name: 'Travel', solutions: ['Dynamic Pricing Optimization', 'Personalized Recommendations', 'Demand Forecasting', 'Customer Service Chatbots', 'Route Optimization', 'Sentiment Analysis'] },
    { name: 'Nonprofit Organizations', solutions: ['Donor Behavior Analysis', 'Fundraising Optimization', 'Volunteer Matching', 'Impact Measurement', 'Grant Application AI', 'Social Media Analytics'] },
    { name: 'Fashion & Lifestyle', solutions: ['Trend Forecasting', 'Personalized Styling', 'Inventory Management', 'Size Recommendation', 'Visual Search', 'Customer Preference Analysis'] },
    { name: 'Food & Beverage', solutions: ['Demand Forecasting', 'Recipe Optimization', 'Quality Control', 'Supply Chain Management', 'Customer Preference Analysis', 'Menu Optimization'] },
    { name: 'Sports & Fitness', solutions: ['Performance Analytics', 'Injury Prediction', 'Training Optimization', 'Player Scouting AI', 'Fan Engagement Analytics', 'Biometric Analysis'] }
  ],
  toolItems: [
    { name: 'Python', icon: 'https://cdn.simpleicons.org/python' },
    { name: 'TensorFlow', icon: 'https://cdn.simpleicons.org/tensorflow' },
    { name: 'PyTorch', icon: 'https://cdn.simpleicons.org/pytorch' },
    { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs' },
    { name: 'React', icon: 'https://cdn.simpleicons.org/react' },
    { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs' },
    { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' },
    { name: 'Kubernetes', icon: 'https://cdn.simpleicons.org/kubernetes' },
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/amazonwebservices/amazonwebservices-original.svg' }
  ],
  fallbackProjects: [
    {
      name: 'AI Sales Assistant Platform',
      description: 'An intelligent sales automation platform that predicts customer behavior, optimizes sales pipelines, and automates lead qualification. Features include automated email campaigns, lead scoring, sales forecasting, and real-time performance analytics.',
      tags: ['Machine Learning', 'NLP', 'Python', 'TensorFlow', 'Sales Automation'],
      image: '/services/ai-services/ai-sales-assistant-platform.webp'
    },
    {
      name: 'Healthcare AI Diagnostic System',
      description: 'An advanced AI-powered diagnostic tool that assists medical professionals with accurate patient analysis and treatment recommendations, integrated with electronic health records.',
      tags: ['Deep Learning', 'Computer Vision', 'Python', 'PyTorch', 'Medical AI'],
      image: '/services/ai-services/healthcare-ai-diagnostic-system.webp'
    },
    {
      name: 'Retail AI Analytics Platform',
      description: 'A comprehensive AI analytics system for retail businesses providing smart inventory management, demand forecasting, and customer behavior prediction to optimize stock and profitability.',
      tags: ['Predictive Analytics', 'ML', 'Python', 'Scikit-learn', 'Retail Intelligence'],
      image: '/services/ai-services/retail-ai-analytics-platform.webp'
    },
    {
      name: 'Financial AI Fraud Detection',
      description: 'An advanced fraud detection and risk assessment system using machine learning to identify suspicious transactions in real-time, with adaptive learning to stay ahead of evolving fraud tactics.',
      tags: ['Anomaly Detection', 'ML', 'Python', 'XGBoost', 'Financial Security'],
      image: '/services/ai-services/financial-ai-fraud-detection.webp'
    },
    {
      name: 'Manufacturing AI Quality Control',
      description: 'An AI-driven quality control and predictive maintenance system that uses computer vision to detect defects in real-time and predicts equipment failures before they occur.',
      tags: ['IoT Integration', 'ML', 'Python', 'TensorFlow', 'Computer Vision'],
      image: '/services/ai-services/manufacturing-ai-quality-control.webp'
    },
    {
      name: 'Education AI Personalized Learning',
      description: 'A personalized learning assistant that adapts to individual student needs, using NLP and recommendation algorithms to create customized learning paths and real-time feedback.',
      tags: ['NLP', 'Recommendation Systems', 'Python', 'BERT', 'EdTech'],
      image: '/services/ai-services/education-ai-personalized-learning.webp'
    }
  ],
};

export default function AiServices() {
  return <ServiceDetail service={service} />;
}

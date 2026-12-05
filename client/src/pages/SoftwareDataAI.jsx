import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "software-data-ai",
  hero: {
    "label": "Software Development & Data AI",
    "title": "Build Intelligent Software Solutions With AI & Data",
    "description": "Transform your business with custom software solutions powered by artificial intelligence, machine learning, and advanced data analytics.",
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
        "value": "100+",
        "label": "AI Projects"
      },
      {
        "value": "95%",
        "label": "Accuracy Rate"
      },
      {
        "value": "10TB+",
        "label": "Data Processed"
      }
    ],
    "image": "/services/software-data-ai.webp",
    "imageAlt": "Code open in a software editor",
    "tone": "sky",
    "animation": "/Lottie/Software%20House.json"
  },
  features: {"title":"Why Choose Our Software & AI Services?","description":"We combine cutting-edge AI technologies with software engineering expertise to deliver intelligent solutions."},
  process: {"title":"How We Build Your AI Solution","description":"A proven methodology that ensures quality, transparency, and successful project delivery."},
  tools: {"title":"Technologies We Use","description":"We leverage the latest AI, ML, and data processing technologies to build robust solutions."},
  work: {"title":"Featured Projects","description":"Explore some of our successful AI and software development projects that have transformed businesses."},
  featureItems: [
    {
      icon: 'fas fa-brain',
      title: 'AI & Machine Learning',
      description: 'Build intelligent systems with machine learning models that learn, adapt, and make data-driven decisions.'
    },
    {
      icon: 'fas fa-database',
      title: 'Data Engineering',
      description: 'Design and implement robust data pipelines for collecting, processing, and analyzing large-scale datasets.'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with advanced analytics and visualization tools.'
    },
    {
      icon: 'fas fa-robot',
      title: 'Automation Solutions',
      description: 'Automate business processes with intelligent systems that reduce manual work and increase efficiency.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud Integration',
      description: 'Leverage cloud platforms for scalable, cost-effective AI and data processing solutions.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Data Security',
      description: 'Ensure data privacy and security with encryption, access controls, and compliance measures.'
    }
  ],
  steps: [
    {
      step: '01',
      title: 'Data Assessment',
      description: 'We analyze your data sources, quality, and requirements to design the optimal solution architecture.'
    },
    {
      step: '02',
      title: 'Model Development',
      description: 'We develop and train AI/ML models tailored to your specific business needs and use cases.'
    },
    {
      step: '03',
      title: 'Integration & Testing',
      description: 'We integrate solutions into your systems and conduct rigorous testing to ensure accuracy and performance.'
    },
    {
      step: '04',
      title: 'Deployment & Optimization',
      description: 'We deploy your solution and continuously monitor, optimize, and improve model performance.'
    }
  ],
  toolItems: [
    { name: 'Python', icon: 'https://cdn.simpleicons.org/python' },
    { name: 'TensorFlow', icon: 'https://cdn.simpleicons.org/tensorflow' },
    { name: 'PyTorch', icon: 'https://cdn.simpleicons.org/pytorch' },
    { name: 'Apache Spark', icon: 'https://cdn.simpleicons.org/apachespark' },
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/amazonwebservices/amazonwebservices-original.svg' },
    { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' }
  ],
  fallbackProjects: [
    {
      name: 'AI-Powered Analytics Platform',
      description: 'Enterprise analytics platform with machine learning models for predictive insights and data visualization.',
      tags: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
      image: '/services/projects/photo-1551288049-bebda4e38f71.webp'
    },
    {
      name: 'Chatbot Solution',
      description: 'Intelligent chatbot with NLP capabilities for customer support and automated responses.',
      tags: ['Python', 'NLP', 'Dialogflow', 'Node.js'],
      image: '/services/projects/photo-1677442136019-21780ecad995.webp'
    },
    {
      name: 'Data Processing Pipeline',
      description: 'Automated data pipeline for real-time processing, transformation, and analysis of large datasets.',
      tags: ['Apache Spark', 'Kafka', 'Python', 'AWS'],
      image: '/services/projects/photo-1551288049-bebda4e38f71.webp'
    },
    {
      name: 'Predictive Maintenance System',
      description: 'AI-driven system that predicts equipment failures and optimizes maintenance schedules.',
      tags: ['Machine Learning', 'IoT', 'Python', 'Cloud Computing'],
      image: '/services/projects/photo-1485827404703-89b55fcc595e.webp'
    },
    {
      name: 'Recommendation Engine',
      description: 'Personalized recommendation system that increases engagement and conversion rates.',
      tags: ['Deep Learning', 'Neural Networks', 'Python', 'Redis'],
      image: '/services/projects/photo-1551288049-bebda4e38f71.webp'
    },
    {
      name: 'Computer Vision Application',
      description: 'Image recognition and analysis system for automated quality control and object detection.',
      tags: ['OpenCV', 'TensorFlow', 'Python', 'Flask'],
      image: '/services/projects/photo-1555255707-c07966088b7b.webp'
    }
  ],
};

export default function SoftwareDataAI() {
  return <ServiceDetail service={service} />;
}

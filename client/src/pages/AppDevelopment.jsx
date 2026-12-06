import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "app-development",
  hero: {
    "label": "App Development",
    "title": "Build Powerful Mobile Apps That Engage Users",
    "description": "Transform your ideas into stunning mobile applications that captivate users, drive engagement, and deliver exceptional experiences across iOS and Android platforms.",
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
        "label": "Apps Delivered"
      },
      {
        "value": "4.8★",
        "label": "Average Rating"
      },
      {
        "value": "50M+",
        "label": "Downloads"
      }
    ],
    "image": "/home/mobile.webp",
    "imageAlt": "A mobile app open on a smartphone",
    "tone": "sky",
    "animation": "/Lottie/code%20dark.json"
  },
  features: {"title":"Why Choose Our App Development Services?","description":"We combine cutting-edge mobile technologies with strategic thinking to deliver apps that exceed expectations and drive measurable results."},
  process: {"title":"How We Build Your Mobile App","description":"A proven methodology that ensures quality, transparency, and successful project delivery."},
  tools: {"title":"Technologies We Use","description":"We leverage the latest and most reliable technologies to build robust mobile solutions."},
  work: {"title":"Featured Projects","description":"Explore some of our successful mobile app projects that have transformed businesses."},
  featureItems: [
    {
      icon: 'fas fa-mobile-alt',
      title: 'Cross-Platform Development',
      description: 'Build once, deploy everywhere. Our apps work seamlessly on iOS, Android, and web platforms.'
    },
    {
      icon: 'fas fa-rocket',
      title: 'Native Performance',
      description: 'Optimized apps that deliver native-like performance with smooth animations and fast load times.'
    },
    {
      icon: 'fas fa-sync',
      title: 'Real-Time Sync',
      description: 'Keep data synchronized across all devices with real-time updates and offline capabilities.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Enterprise Security',
      description: 'Bank-level security with encryption, secure authentication, and compliance with industry standards.'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Analytics Integration',
      description: 'Built-in analytics to track user behavior, engagement, and app performance metrics.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud Backend',
      description: 'Scalable cloud infrastructure that grows with your user base and handles peak loads effortlessly.'
    }
  ],
  steps: [
    {
      step: '01',
      title: 'Strategy & Planning',
      description: 'We define your app vision, target audience, and key features to create a comprehensive development roadmap.'
    },
    {
      step: '02',
      title: 'UI/UX Design',
      description: 'Our designers create intuitive, beautiful interfaces that provide exceptional user experiences.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'We build your app with clean code, implement features, and conduct thorough testing across devices.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'We help you launch on app stores and provide ongoing support, updates, and maintenance.'
    }
  ],
  toolItems: [
    { name: 'React Native', icon: 'https://cdn.simpleicons.org/react' },
    { name: 'Flutter', icon: 'https://cdn.simpleicons.org/flutter' },
    { name: 'Swift', icon: 'https://cdn.simpleicons.org/swift' },
    { name: 'Kotlin', icon: 'https://cdn.simpleicons.org/kotlin' },
    { name: 'Firebase', icon: 'https://cdn.simpleicons.org/firebase' },
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/amazonwebservices/amazonwebservices-original.svg' }
  ],
  processImages: [
    ['/services/app-development/process-1.webp', 'Strategy & Planning'],
    ['/services/app-development/process-2.webp', 'UI/UX Design'],
    ['/services/app-development/process-3.webp', 'Development & Testing'],
    ['/services/app-development/process-4.webp', 'Launch & Support']
  ],
  fallbackProjects: [
    {
      name: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication and real-time transaction processing.',
      tags: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
      image: '/services/app-development/mobile-banking-app.webp'
    },
    {
      name: 'Fitness Tracking App',
      description: 'Comprehensive fitness app with workout tracking, social features, and progress analytics.',
      tags: ['Flutter', 'Dart', 'Firebase', 'GraphQL'],
      image: '/services/app-development/fitness-tracking-app.webp'
    },
    {
      name: 'Food Delivery Platform',
      description: 'Multi-vendor food delivery app with real-time tracking, payment integration, and order management.',
      tags: ['React Native', 'Express', 'PostgreSQL', 'Stripe'],
      image: '/services/app-development/food-delivery-platform.webp'
    },
    {
      name: 'Social Media App',
      description: 'Engaging social platform with live streaming, stories, and community features.',
      tags: ['Flutter', 'Node.js', 'Socket.io', 'AWS'],
      image: '/services/app-development/social-media-app.webp'
    },
    {
      name: 'E-Learning Mobile App',
      description: 'Interactive learning platform with video courses, quizzes, and progress tracking.',
      tags: ['React Native', 'Python', 'Django', 'Redis'],
      image: '/services/app-development/e-learning-mobile-app.webp'
    },
    {
      name: 'Healthcare App',
      description: 'Telemedicine app with video consultations, prescription management, and health records.',
      tags: ['Flutter', 'Node.js', 'MongoDB', 'Twilio'],
      image: '/services/app-development/healthcare-app.webp'
    }
  ],
};

export default function AppDevelopment() {
  return <ServiceDetail service={service} />;
}

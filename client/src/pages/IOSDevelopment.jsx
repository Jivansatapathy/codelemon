import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "ios-development",
  hero: {
    "label": "iOS Development",
    "title": "Build Premium iOS Apps That Delight Users",
    "description": "Create stunning native iOS applications that leverage Apple's latest technologies, deliver exceptional performance, and provide seamless user experiences.",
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
        "value": "150+",
        "label": "iOS Apps Built"
      },
      {
        "value": "4.9★",
        "label": "Average Rating"
      },
      {
        "value": "10M+",
        "label": "Downloads"
      }
    ],
    "image": "/services/ios-development.webp",
    "imageAlt": "An iPhone held in one hand",
    "tone": "sky",
    "animation": "/Lottie/mobile.json"
  },
  features: {"title":"Why Choose Our iOS Development Services?","description":"We specialize in native iOS development, creating apps that take full advantage of Apple's ecosystem and technologies."},
  process: {"title":"How We Build Your iOS App","description":"A proven methodology that ensures quality, transparency, and successful App Store delivery."},
  tools: {"title":"Technologies We Use","description":"We leverage Apple's latest technologies and frameworks to build cutting-edge iOS applications."},
  work: {"title":"Featured Projects","description":"Explore some of our successful iOS app projects that have transformed businesses."},
  featureItems: [
    {
      icon: 'fas fa-apple',
      title: 'Native iOS Development',
      description: 'Pure Swift and Objective-C apps that leverage iOS capabilities for optimal performance.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'iOS Design Guidelines',
      description: 'Apps that follow Apple\'s Human Interface Guidelines for intuitive, native experiences.'
    },
    {
      icon: 'fas fa-fingerprint',
      title: 'Biometric Security',
      description: 'Face ID, Touch ID, and advanced security features for secure user authentication.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'iCloud Integration',
      description: 'Seamless data sync across devices using CloudKit and iCloud storage.'
    },
    {
      icon: 'fas fa-wallet',
      title: 'Apple Pay Integration',
      description: 'One-tap payments with Apple Pay for frictionless checkout experiences.'
    },
    {
      icon: 'fas fa-star',
      title: 'App Store Optimization',
      description: 'Expert ASO strategies to maximize visibility and downloads on the App Store.'
    }
  ],
  steps: [
    {
      step: '01',
      title: 'iOS Strategy',
      description: 'We define your app concept, target audience, and key features aligned with iOS best practices.'
    },
    {
      step: '02',
      title: 'UI/UX Design',
      description: 'Native iOS designs that follow Apple\'s design principles and create delightful user experiences.'
    },
    {
      step: '03',
      title: 'Swift Development',
      description: 'We build your app using Swift and SwiftUI with clean architecture and best coding practices.'
    },
    {
      step: '04',
      title: 'App Store Launch',
      description: 'We handle App Store submission, review process, and help you launch successfully.'
    }
  ],
  toolItems: [
    { name: 'Swift', icon: 'https://cdn.simpleicons.org/swift' },
    { name: 'SwiftUI', icon: 'https://cdn.simpleicons.org/swift' },
    { name: 'UIKit', icon: 'https://cdn.simpleicons.org/apple' },
    { name: 'Xcode', icon: 'https://cdn.simpleicons.org/xcode' },
    { name: 'Core Data', icon: 'https://cdn.simpleicons.org/apple' },
    { name: 'ARKit', icon: 'https://cdn.simpleicons.org/apple' }
  ],
  processImages: [
    ['/services/ios-development/process-1.webp', 'iOS Strategy'],
    ['/services/ios-development/process-2.webp', 'UI/UX Design'],
    ['/services/ios-development/process-3.webp', 'Swift Development'],
    ['/services/ios-development/process-4.webp', 'App Store Launch']
  ],
  fallbackProjects: [
    {
      name: 'iOS Banking App',
      description: 'Secure iOS banking application with Face ID, Touch ID, and advanced financial features.',
      tags: ['Swift', 'SwiftUI', 'Core Data', 'Alamofire'],
      image: '/services/ios-development/ios-banking-app.webp'
    },
    {
      name: 'Fitness Tracking iOS App',
      description: 'Native iOS fitness app with HealthKit integration, workout tracking, and social features.',
      tags: ['Swift', 'UIKit', 'HealthKit', 'CloudKit'],
      image: '/services/ios-development/fitness-tracking-ios-app.webp'
    },
    {
      name: 'iOS Social Media App',
      description: 'Engaging social platform with Stories, Live streaming, and AR filters for iOS.',
      tags: ['Swift', 'SwiftUI', 'ARKit', 'Firebase'],
      image: '/services/ios-development/ios-social-media-app.webp'
    },
    {
      name: 'iOS E-Learning App',
      description: 'Interactive learning platform with video courses, offline downloads, and progress tracking.',
      tags: ['Swift', 'AVFoundation', 'Core Data', 'StoreKit'],
      image: '/services/ios-development/ios-e-learning-app.webp'
    },
    {
      name: 'iOS Healthcare App',
      description: 'Telemedicine iOS app with video consultations and HealthKit integration.',
      tags: ['Swift', 'SwiftUI', 'HealthKit', 'WebRTC'],
      image: '/services/ios-development/ios-healthcare-app.webp'
    },
    {
      name: 'iOS Food Delivery App',
      description: 'On-demand food delivery app with real-time tracking and Apple Pay integration.',
      tags: ['Swift', 'UIKit', 'MapKit', 'PassKit'],
      image: '/services/ios-development/ios-food-delivery-app.webp'
    }
  ],
};

export default function IOSDevelopment() {
  return <ServiceDetail service={service} />;
}

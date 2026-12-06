import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "cloud-services",
  hero: {
    "label": "Cloud Services",
    "title": "Accelerate Your Business With Cloud Solutions",
    "description": "Transform your infrastructure with scalable cloud services that reduce costs, improve performance, and enable rapid innovation.",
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
        "value": "200+",
        "label": "Cloud Migrations"
      },
      {
        "value": "99.9%",
        "label": "Uptime SLA"
      },
      {
        "value": "-40%",
        "label": "Avg. Cost Reduction"
      }
    ],
    "image": "/home/launch.webp",
    "imageAlt": "Rows of connected servers",
    "tone": "sky",
    "animation": "/Lottie/Sync%20Data.json"
  },
  features: {"title":"Why Choose Our Cloud Services?","description":"We provide comprehensive cloud solutions that help businesses scale, optimize costs, and accelerate digital transformation."},
  process: {"title":"How We Deliver Cloud Solutions","description":"A proven methodology that ensures successful cloud adoption, migration, and optimization."},
  tools: {"title":"Cloud Platforms & Tools We Use","description":"We work with leading cloud platforms and modern DevOps tools to deliver robust solutions."},
  work: {"title":"Featured Cloud Projects","description":"Explore some of our successful cloud implementations that have transformed businesses."},
  featureItems: [
    { icon: 'fas fa-cloud', title: 'Cloud Migration & Strategy', description: 'Seamless migration to cloud platforms with minimal downtime and optimized cost structures.' },
    { icon: 'fas fa-server', title: 'Infrastructure as Code', description: 'Automated infrastructure provisioning and management using modern IaC tools for consistency and reliability.' },
    { icon: 'fas fa-shield-alt', title: 'Cloud Security & Compliance', description: 'Enterprise-grade security measures, compliance frameworks, and continuous monitoring for your cloud infrastructure.' },
    { icon: 'fas fa-chart-line', title: 'Cost Optimization', description: 'Strategic cloud resource management to reduce costs while maintaining performance and scalability.' },
    { icon: 'fas fa-sync-alt', title: 'DevOps & CI/CD', description: 'Automated deployment pipelines, containerization, and infrastructure automation for faster delivery.' },
    { icon: 'fas fa-headset', title: '24/7 Cloud Support', description: 'Round-the-clock monitoring, support, and maintenance to ensure your cloud infrastructure runs smoothly.' }
  ],
  steps: [
    { step: '01', title: 'Cloud Assessment', description: 'We analyze your current infrastructure, identify migration opportunities, and create a comprehensive cloud strategy.' },
    { step: '02', title: 'Architecture Design', description: 'We design scalable, secure, and cost-effective cloud architectures tailored to your business needs.' },
    { step: '03', title: 'Migration & Deployment', description: 'We execute the migration with minimal disruption, ensuring data integrity and system availability.' },
    { step: '04', title: 'Optimization & Support', description: 'We continuously monitor, optimize, and support your cloud infrastructure for peak performance and cost efficiency.' }
  ],
  toolItems: [
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/amazonwebservices/amazonwebservices-original.svg' },
    { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' },
    { name: 'Kubernetes', icon: 'https://cdn.simpleicons.org/kubernetes' },
    { name: 'Azure', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/azure/azure-original.svg' },
    { name: 'GCP', icon: 'https://cdn.simpleicons.org/googlecloud' },
    { name: 'Terraform', icon: 'https://cdn.simpleicons.org/terraform' }
  ],
  processImages: [
    ['/services/cloud-services/process-1.webp', 'Cloud Assessment'],
    ['/services/cloud-services/process-2.webp', 'Architecture Design'],
    ['/services/cloud-services/process-3.webp', 'Migration & Deployment'],
    ['/services/cloud-services/process-4.webp', 'Optimization & Support']
  ],
  fallbackProjects: [
    {
      name: 'Enterprise AWS Cloud Migration',
      description: 'A comprehensive cloud migration project that seamlessly moved enterprise infrastructure to AWS with zero downtime, featuring auto-scaling, load balancing, and disaster recovery. Achieved 40% cost reduction with 99.9% uptime.',
      tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Cloud Migration'],
      image: '/services/cloud-services/enterprise-aws-cloud-migration.webp'
    },
    {
      name: 'Multi-Cloud Hybrid Architecture',
      description: 'A sophisticated hybrid cloud solution leveraging AWS, Azure, and GCP for optimal performance and cost efficiency, with seamless data synchronization and automated failover.',
      tags: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Multi-Cloud'],
      image: '/services/cloud-services/multi-cloud-hybrid-architecture.webp'
    },
    {
      name: 'Cloud-Native Microservices Platform',
      description: 'A modern microservices architecture deployed on cloud infrastructure with auto-scaling, handling millions of requests daily. Achieved 10x performance improvement and 60% cost reduction.',
      tags: ['Docker', 'Kubernetes', 'AWS', 'Node.js', 'Microservices'],
      image: '/services/cloud-services/cloud-native-microservices-platform.webp'
    },
    {
      name: 'DevOps CI/CD Pipeline Implementation',
      description: 'A complete CI/CD pipeline with automated testing, deployment, and monitoring, including blue-green deployments and rollback capabilities. Reduced deployment time from days to minutes.',
      tags: ['Jenkins', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'],
      image: '/services/cloud-services/devops-ci-cd-pipeline-implementation.webp'
    },
    {
      name: 'Cloud Security & Compliance Framework',
      description: 'A comprehensive cloud security framework with zero-trust architecture, multi-factor authentication, and automated compliance reporting for GDPR, HIPAA, and SOC 2.',
      tags: ['AWS', 'Security', 'Compliance', 'Monitoring', 'Encryption'],
      image: '/services/cloud-services/cloud-security-compliance-framework.webp'
    },
    {
      name: 'Serverless Application Architecture',
      description: 'A cost-effective serverless solution using AWS Lambda and API Gateway for scalable applications, achieving 70% cost reduction versus traditional server-based architecture.',
      tags: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudFront', 'Serverless'],
      image: '/services/cloud-services/serverless-application-architecture.webp'
    }
  ],
};

export default function CloudServices() {
  return <ServiceDetail service={service} />;
}

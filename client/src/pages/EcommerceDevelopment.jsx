import React from 'react';
import ServiceDetail from './ServiceDetail';

const service = {
  slug: "ecommerce-development",
  hero: {
    "label": "Ecommerce Development",
    "title": "Build Profitable Online Stores That Drive Sales",
    "description": "Create powerful e-commerce platforms that convert visitors into customers, streamline operations, and scale your online business to new heights.",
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
        "label": "Stores Launched"
      },
      {
        "value": "$50M+",
        "label": "Revenue Generated"
      },
      {
        "value": "95%",
        "label": "Conversion Rate"
      }
    ],
    "image": "/services/ecommerce-development.webp",
    "imageAlt": "A shopping cart outside a storefront",
    "tone": "sand",
    "animation": "/Lottie/ecommerce%20order%20fulfillment%20automation.json"
  },
  features: {"title":"Why Choose Our Ecommerce Development Services?","description":"We combine proven e-commerce platforms with custom solutions to deliver stores that maximize conversions and revenue."},
  process: {"title":"How We Build Your E-Commerce Store","description":"A proven methodology that ensures quality, transparency, and successful project delivery."},
  tools: {"title":"Technologies We Use","description":"We leverage the latest and most reliable e-commerce technologies to build robust online stores."},
  work: {"title":"Featured Projects","description":"Explore some of our successful e-commerce projects that have transformed businesses."},
  featureItems: [
    {
      icon: 'fas fa-shopping-cart',
      title: 'Complete Shopping Solutions',
      description: 'Full-featured e-commerce platforms with shopping carts, checkout, and payment processing.'
    },
    {
      icon: 'fas fa-credit-card',
      title: 'Payment Integration',
      description: 'Seamless integration with multiple payment gateways including Stripe, PayPal, and Square.'
    },
    {
      icon: 'fas fa-box',
      title: 'Inventory Management',
      description: 'Advanced inventory tracking, stock alerts, and automated reordering systems.'
    },
    {
      icon: 'fas fa-chart-pie',
      title: 'Analytics & Reporting',
      description: 'Comprehensive analytics dashboard to track sales, customer behavior, and revenue metrics.'
    },
    {
      icon: 'fas fa-user-shield',
      title: 'Secure Transactions',
      description: 'PCI-compliant payment processing with SSL encryption and fraud protection.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile-Optimized',
      description: 'Fully responsive stores that provide exceptional shopping experiences on all devices.'
    }
  ],
  steps: [
    {
      step: '01',
      title: 'Store Planning',
      description: 'We analyze your products, target market, and business model to design the perfect e-commerce solution.'
    },
    {
      step: '02',
      title: 'Platform Selection',
      description: 'We recommend and implement the best e-commerce platform based on your specific needs and scale.'
    },
    {
      step: '03',
      title: 'Development & Integration',
      description: 'We build your store, integrate payment systems, and set up inventory management and shipping.'
    },
    {
      step: '04',
      title: 'Launch & Growth',
      description: 'We launch your store and provide ongoing support, optimization, and marketing integration.'
    }
  ],
  toolItems: [
    { name: 'Shopify', icon: 'https://cdn.simpleicons.org/shopify' },
    { name: 'WooCommerce', icon: 'https://cdn.simpleicons.org/woocommerce' },
    { name: 'Magento', icon: 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/magento/magento-original.svg' },
    { name: 'BigCommerce', icon: 'https://cdn.simpleicons.org/bigcommerce' },
    { name: 'Stripe', icon: 'https://cdn.simpleicons.org/stripe' },
    { name: 'PayPal', icon: 'https://cdn.simpleicons.org/paypal' }
  ],
  processImages: [
    ['/services/ecommerce-development/process-1.webp', 'Store Planning'],
    ['/services/ecommerce-development/process-2.webp', 'Platform Selection'],
    ['/services/ecommerce-development/process-3.webp', 'Development & Integration'],
    ['/services/ecommerce-development/process-4.webp', 'Launch & Growth']
  ],
  fallbackProjects: [
    {
      name: 'Multi-Vendor Marketplace',
      description: 'Comprehensive marketplace platform connecting buyers and sellers with advanced commission management.',
      tags: ['Magento', 'PHP', 'MySQL', 'Stripe'],
      image: '/services/ecommerce-development/multi-vendor-marketplace.webp'
    },
    {
      name: 'Fashion E-Commerce Store',
      description: 'Stylish online fashion store with virtual try-on, size recommendations, and personalized shopping.',
      tags: ['Shopify Plus', 'Liquid', 'React', 'Node.js'],
      image: '/services/ecommerce-development/fashion-e-commerce-store.webp'
    },
    {
      name: 'B2B E-Commerce Platform',
      description: 'Enterprise B2B platform with bulk ordering, custom pricing, and account management features.',
      tags: ['WooCommerce', 'WordPress', 'PHP', 'WooCommerce API'],
      image: '/services/ecommerce-development/b2b-e-commerce-platform.webp'
    },
    {
      name: 'Subscription Box Service',
      description: 'Recurring subscription platform with customizable boxes and automated billing management.',
      tags: ['BigCommerce', 'JavaScript', 'Stripe', 'Zapier'],
      image: '/services/ecommerce-development/subscription-box-service.webp'
    },
    {
      name: 'Grocery Delivery App',
      description: 'On-demand grocery delivery platform with real-time inventory and order tracking.',
      tags: ['React', 'Node.js', 'MongoDB', 'Twilio'],
      image: '/services/ecommerce-development/grocery-delivery-app.webp'
    },
    {
      name: 'Luxury Goods Store',
      description: 'Premium e-commerce experience with AR product visualization and concierge services.',
      tags: ['Shopify', 'Three.js', 'AR.js', 'Stripe'],
      image: '/services/ecommerce-development/luxury-goods-store.webp'
    }
  ],
};

export default function EcommerceDevelopment() {
  return <ServiceDetail service={service} />;
}

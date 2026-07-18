/* Industries data recovered from the live site - used by the Industries page */

export const industries = [
  {
    id: 'financial-services',
    title: 'Financial Services',
    eyebrow: 'Banking & Finance',
    headline: 'Secure, compliant financial technology solutions that drive growth and ensure regulatory compliance.',
    industryList: ['Banks', 'FinTech', 'Payment Processors', 'Investment Firms', 'Credit Unions', 'Insurance Companies'],
    issues: [
      { title: 'Regulatory compliance complexity', description: 'Multiple regulations require constant system updates and monitoring.' },
      { title: 'Security vulnerabilities in legacy systems', description: 'Outdated infrastructure exposes sensitive financial data to risks.' },
      { title: 'Slow transaction processing', description: 'Legacy systems cause delays in payment and settlement processes.' },
      { title: 'Poor customer experience', description: 'Fragmented digital channels create inconsistent user journeys.' },
      { title: 'Data silos and integration challenges', description: 'Disconnected systems prevent real-time insights and reporting.' },
    ],
    solutions: [
      { title: 'Compliance-by-design architecture', description: 'Built-in regulatory controls with automated compliance monitoring and audit trails.', metric: '100% compliance' },
      { title: 'Bank-grade security infrastructure', description: 'End-to-end encryption, real-time threat detection, and zero-trust architecture.', metric: 'Zero breaches' },
      { title: 'High-performance cloud-native systems', description: 'Microservices architecture enabling sub-second transaction processing at scale.', metric: '10x faster' },
      { title: 'Unified digital banking platform', description: 'Seamless omnichannel experience with consistent UX across all touchpoints.', metric: '60% higher engagement' },
      { title: 'Real-time data integration platform', description: 'API-first architecture connecting all systems for instant insights and reporting.', metric: '50% faster decisions' },
    ]
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    eyebrow: 'Healthcare & Life Sciences',
    headline: 'HIPAA-compliant healthcare technology solutions that improve patient care and operational efficiency.',
    industryList: ['Hospitals', 'Clinics', 'Pharmaceuticals', 'Medical Devices', 'Telemedicine', 'Health Insurance'],
    issues: [
      { title: 'HIPAA compliance and data security', description: 'Strict regulations require robust patient data protection measures.' },
      { title: 'Interoperability between systems', description: 'Fragmented EHR systems prevent seamless data exchange.' },
      { title: 'Patient engagement challenges', description: 'Outdated portals reduce patient satisfaction and appointment adherence.' },
      { title: 'Inefficient clinical workflows', description: 'Manual processes slow down care delivery and increase errors.' },
      { title: 'Telemedicine platform limitations', description: 'Legacy systems cannot support modern remote care requirements.' },
    ],
    solutions: [
      { title: 'HIPAA-compliant cloud infrastructure', description: 'End-to-end encryption, audit logs, and automated compliance monitoring.', metric: '100% HIPAA compliant' },
      { title: 'HL7/FHIR integration platform', description: 'Standardized APIs enabling seamless data exchange between healthcare systems.', metric: '90% faster integration' },
      { title: 'Modern patient engagement portal', description: 'Mobile-first platform with appointment scheduling, telehealth, and health records access.', metric: '70% higher satisfaction' },
      { title: 'AI-powered clinical workflow automation', description: 'Intelligent systems reducing manual tasks and improving care coordination.', metric: '40% time saved' },
      { title: 'Scalable telemedicine platform', description: 'High-quality video, secure messaging, and integrated EHR for remote care delivery.', metric: '5x patient reach' },
    ]
  },
  {
    id: 'retail-ecommerce',
    title: 'Retail & E-commerce',
    eyebrow: 'Retail & E-commerce',
    headline: 'Omnichannel retail solutions that deliver seamless shopping experiences and drive conversions.',
    industryList: ['E-commerce', 'Brick & Mortar', 'Marketplaces', 'Fashion', 'Consumer Goods', 'Grocery'],
    issues: [
      { title: 'Poor omnichannel experience', description: 'Disconnected online and offline channels create inconsistent customer journeys.' },
      { title: 'Inventory management complexity', description: 'Real-time inventory visibility across channels is challenging.' },
      { title: 'Slow checkout processes', description: 'Friction in payment and checkout reduces conversion rates.' },
      { title: 'Limited personalization capabilities', description: 'Inability to deliver tailored experiences based on customer behavior.' },
      { title: 'Mobile experience gaps', description: 'Non-responsive or slow mobile sites drive customers away.' },
    ],
    solutions: [
      { title: 'Unified omnichannel platform', description: 'Seamless integration of online, mobile, and in-store experiences with shared data.', metric: '45% higher conversion' },
      { title: 'Real-time inventory management system', description: 'Cloud-based platform providing instant visibility across all channels and locations.', metric: '30% less stockouts' },
      { title: 'One-click checkout optimization', description: 'Streamlined payment flows with saved preferences and multiple payment options.', metric: '50% faster checkout' },
      { title: 'AI-driven personalization engine', description: 'Machine learning algorithms delivering product recommendations and tailored content.', metric: '35% higher AOV' },
      { title: 'Progressive Web App (PWA)', description: 'Fast, app-like mobile experience with offline capabilities and push notifications.', metric: '3x mobile engagement' },
    ]
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    eyebrow: 'Manufacturing & Industrial',
    headline: 'Industry 4.0 solutions that optimize production, reduce costs, and enable smart manufacturing.',
    industryList: ['Automotive', 'Aerospace', 'Electronics', 'Food & Beverage', 'Pharmaceuticals', 'Heavy Machinery'],
    issues: [
      { title: 'Legacy MES and ERP systems', description: 'Outdated manufacturing execution systems limit operational visibility.' },
      { title: 'Lack of real-time production monitoring', description: 'Inability to track production metrics and quality in real-time.' },
      { title: 'Supply chain visibility gaps', description: 'Limited visibility into supplier performance and inventory levels.' },
      { title: 'Quality control inefficiencies', description: 'Manual inspection processes slow down production and increase defects.' },
      { title: 'IoT integration challenges', description: 'Difficulty connecting and managing industrial IoT devices and sensors.' },
    ],
    solutions: [
      { title: 'Modern MES/ERP integration', description: 'Cloud-based manufacturing systems with real-time data synchronization and analytics.', metric: '25% efficiency gain' },
      { title: 'Real-time production dashboard', description: 'Live monitoring of KPIs, machine status, and quality metrics across all production lines.', metric: '90% faster insights' },
      { title: 'Supply chain visibility platform', description: 'End-to-end tracking from suppliers to customers with predictive analytics.', metric: '40% cost reduction' },
      { title: 'AI-powered quality control', description: 'Computer vision and machine learning for automated defect detection and prevention.', metric: '60% fewer defects' },
      { title: 'Industrial IoT platform', description: 'Scalable platform connecting and managing sensors, devices, and production equipment.', metric: '50% downtime reduction' },
    ]
  },
  {
    id: 'education',
    title: 'Education',
    eyebrow: 'Education & EdTech',
    headline: 'Digital learning platforms that enhance student engagement and streamline educational operations.',
    industryList: ['K-12 Schools', 'Universities', 'Online Learning', 'Corporate Training', 'LMS Platforms', 'Educational Apps'],
    issues: [
      { title: 'Outdated learning management systems', description: 'Legacy LMS platforms lack modern features and user-friendly interfaces.' },
      { title: 'Limited student engagement tools', description: 'Inability to create interactive and personalized learning experiences.' },
      { title: 'Administrative process inefficiencies', description: 'Manual enrollment, grading, and reporting processes consume time.' },
      { title: 'Remote learning platform limitations', description: 'Inadequate tools for effective virtual classrooms and collaboration.' },
      { title: 'Data analytics and reporting gaps', description: 'Lack of insights into student performance and learning outcomes.' },
    ],
    solutions: [
      { title: 'Modern cloud-based LMS', description: 'Feature-rich learning platform with intuitive UI, mobile access, and advanced analytics.', metric: '80% user satisfaction' },
      { title: 'Interactive learning experience platform', description: 'Gamification, multimedia content, and adaptive learning paths for better engagement.', metric: '50% higher completion' },
      { title: 'Automated administrative workflows', description: 'Streamlined enrollment, grading, scheduling, and reporting with automation.', metric: '70% time saved' },
      { title: 'Virtual classroom platform', description: 'High-quality video conferencing, screen sharing, and collaborative tools for remote learning.', metric: '95% uptime' },
      { title: 'Learning analytics dashboard', description: 'Real-time insights into student progress, engagement, and performance metrics.', metric: '60% better outcomes' },
    ]
  },
  {
    id: 'staffing-solutions',
    title: 'Staffing Solutions',
    eyebrow: 'Staffing & Recruitment',
    headline: 'Technology solutions that streamline recruitment, talent management, and workforce optimization.',
    industryList: ['Staffing Agencies', 'Recruitment Firms', 'HR Tech', 'Talent Platforms', 'Workforce Management', 'Contract Staffing'],
    issues: [
      { title: 'Manual recruitment processes', description: 'Time-consuming candidate screening, scheduling, and onboarding workflows.' },
      { title: 'Candidate database management', description: 'Difficulty tracking and managing large pools of candidates effectively.' },
      { title: 'Client-candidate matching inefficiencies', description: 'Lack of intelligent matching algorithms for optimal placements.' },
      { title: 'Compliance and documentation challenges', description: 'Complex requirements for background checks, contracts, and regulatory compliance.' },
      { title: 'Limited analytics and reporting', description: 'Inability to track placement success rates, time-to-fill, and revenue metrics.' },
    ],
    solutions: [
      { title: 'Automated recruitment platform', description: 'AI-powered candidate sourcing, screening, and scheduling to accelerate hiring.', metric: '50% faster placements' },
      { title: 'Centralized talent database', description: 'Cloud-based ATS with advanced search, tagging, and candidate relationship management.', metric: '3x candidate reach' },
      { title: 'AI-driven matching engine', description: 'Machine learning algorithms matching candidates to roles based on skills, experience, and fit.', metric: '40% better matches' },
      { title: 'Compliance automation system', description: 'Automated background checks, document management, and regulatory compliance workflows.', metric: '90% time saved' },
      { title: 'Business intelligence dashboard', description: 'Real-time analytics on placements, revenue, client satisfaction, and market trends.', metric: '35% revenue growth' },
    ]
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    eyebrow: 'Real Estate & PropTech',
    headline: 'Property technology solutions that streamline operations and enhance customer experiences.',
    industryList: ['Property Management', 'Real Estate Agencies', 'Commercial Real Estate', 'PropTech', 'Construction', 'Facilities Management'],
    issues: [
      { title: 'Fragmented property management systems', description: 'Multiple disconnected systems for listings, tenants, and maintenance.' },
      { title: 'Inefficient tenant communication', description: 'Lack of centralized communication channels for maintenance requests and updates.' },
      { title: 'Manual lease and document management', description: 'Paper-based processes slow down lease signing and document tracking.' },
      { title: 'Limited property analytics', description: 'Inability to track occupancy rates, revenue, and maintenance costs effectively.' },
      { title: 'Virtual tour and showing limitations', description: 'Outdated technology for remote property viewing and virtual tours.' },
    ],
    solutions: [
      { title: 'Unified property management platform', description: 'Integrated system managing listings, tenants, maintenance, and financials in one place.', metric: '40% efficiency gain' },
      { title: 'Tenant engagement mobile app', description: 'Self-service portal for maintenance requests, payments, and communication.', metric: '70% faster response' },
      { title: 'Digital lease management system', description: 'Electronic signatures, automated workflows, and cloud-based document storage.', metric: '80% time saved' },
      { title: 'Property analytics dashboard', description: 'Real-time insights into occupancy, revenue, expenses, and market trends.', metric: '30% revenue increase' },
      { title: 'Immersive virtual tour platform', description: '360° virtual tours, AR property visualization, and remote showing capabilities.', metric: '3x more leads' },
    ]
  },
  {
    id: 'logistics-transportation',
    title: 'Logistics & Transportation',
    eyebrow: 'Logistics & Supply Chain',
    headline: 'Supply chain technology solutions that optimize operations and improve delivery efficiency.',
    industryList: ['Logistics Companies', 'Shipping & Freight', 'Warehouse Management', 'Last-Mile Delivery', 'Fleet Management', '3PL Providers'],
    issues: [
      { title: 'Limited real-time tracking visibility', description: 'Inability to provide accurate shipment tracking and delivery updates.' },
      { title: 'Inefficient route optimization', description: 'Manual route planning leads to increased fuel costs and delivery delays.' },
      { title: 'Warehouse management inefficiencies', description: 'Outdated WMS systems slow down picking, packing, and inventory management.' },
      { title: 'Fragmented communication channels', description: 'Disconnected systems for drivers, customers, and warehouse staff.' },
      { title: 'Lack of predictive analytics', description: 'Inability to forecast demand, optimize inventory, and prevent disruptions.' },
    ],
    solutions: [
      { title: 'Real-time tracking platform', description: 'GPS-enabled tracking with live updates, ETAs, and delivery notifications for customers.', metric: '95% accuracy' },
      { title: 'AI-powered route optimization', description: 'Dynamic routing algorithms considering traffic, weather, and delivery windows.', metric: '25% fuel savings' },
      { title: 'Modern warehouse management system', description: 'Cloud-based WMS with barcode scanning, automated workflows, and inventory optimization.', metric: '50% faster fulfillment' },
      { title: 'Unified communication platform', description: 'Integrated messaging and notifications connecting drivers, warehouses, and customers.', metric: '60% fewer delays' },
      { title: 'Predictive supply chain analytics', description: 'Machine learning models forecasting demand, optimizing inventory, and preventing issues.', metric: '30% cost reduction' },
    ]
  },
  {
    id: 'automotive',
    title: 'Automotive',
    eyebrow: 'Automotive & Transportation',
    headline: 'Advanced technology solutions for automotive manufacturers, dealers, and service providers.',
    industryList: ['Car Manufacturers', 'Auto Dealers', 'Fleet Management', 'Auto Parts', 'Service Centers', 'Electric Vehicles'],
    issues: [
      { title: 'Legacy manufacturing systems', description: 'Outdated production and quality control systems limit efficiency and innovation.' },
      { title: 'Supply chain complexity', description: 'Managing global supply chains with multiple suppliers and parts is challenging.' },
      { title: 'Customer experience gaps', description: 'Fragmented digital experiences across sales, service, and ownership journey.' },
      { title: 'Predictive maintenance limitations', description: 'Inability to predict and prevent vehicle failures before they occur.' },
      { title: 'Electric vehicle infrastructure', description: 'Challenges in managing EV charging networks and battery management systems.' },
    ],
    solutions: [
      { title: 'Smart manufacturing platform', description: 'IoT-enabled production systems with real-time monitoring and quality control.', metric: '30% efficiency gain' },
      { title: 'Supply chain visibility system', description: 'End-to-end tracking and analytics for parts, inventory, and supplier management.', metric: '40% cost reduction' },
      { title: 'Unified customer experience platform', description: 'Seamless digital journey from research to purchase, service, and ownership.', metric: '50% higher satisfaction' },
      { title: 'AI-powered predictive maintenance', description: 'Machine learning models predicting vehicle issues and optimizing service schedules.', metric: '60% fewer breakdowns' },
      { title: 'EV management ecosystem', description: 'Charging network management, battery analytics, and fleet optimization for electric vehicles.', metric: '35% energy savings' },
    ]
  },
  {
    id: 'fintech',
    title: 'FinTech',
    eyebrow: 'Financial Technology',
    headline: 'Innovative financial technology solutions that transform digital banking and payment experiences.',
    industryList: ['Digital Banking', 'Payment Platforms', 'Cryptocurrency', 'Lending Platforms', 'Wealth Management', 'InsurTech'],
    issues: [
      { title: 'Regulatory compliance complexity', description: 'Navigating complex financial regulations across different markets and jurisdictions.' },
      { title: 'Security and fraud prevention', description: 'Protecting sensitive financial data and preventing fraudulent transactions.' },
      { title: 'Payment processing limitations', description: 'Slow transaction processing and high fees impact user experience.' },
      { title: 'User experience challenges', description: 'Complex interfaces and poor mobile experiences reduce adoption rates.' },
      { title: 'API integration difficulties', description: 'Challenges connecting with banks, payment processors, and third-party services.' },
    ],
    solutions: [
      { title: 'Compliance automation platform', description: 'Automated regulatory monitoring, reporting, and compliance workflows.', metric: '100% compliance' },
      { title: 'Advanced fraud detection system', description: 'AI-powered real-time fraud detection and prevention with machine learning.', metric: '99.9% accuracy' },
      { title: 'High-performance payment gateway', description: 'Cloud-native payment processing with sub-second transaction times.', metric: '10x faster' },
      { title: 'Mobile-first banking platform', description: 'Intuitive mobile apps with biometric security and seamless user experience.', metric: '70% higher engagement' },
      { title: 'Open banking API platform', description: 'Secure API infrastructure connecting with banks, payment providers, and fintech services.', metric: '90% faster integration' },
    ]
  },
  {
    id: 'travel',
    title: 'Travel',
    eyebrow: 'Travel & Hospitality',
    headline: 'Technology solutions that enhance travel experiences and optimize hospitality operations.',
    industryList: ['Airlines', 'Hotels', 'Travel Agencies', 'Tourism', 'Car Rentals', 'Cruise Lines'],
    issues: [
      { title: 'Dynamic pricing complexity', description: 'Challenges in managing real-time pricing across multiple channels and markets.' },
      { title: 'Booking system limitations', description: 'Outdated reservation systems with poor user experience and limited functionality.' },
      { title: 'Customer service inefficiencies', description: 'Inability to provide 24/7 support and handle high volumes of inquiries.' },
      { title: 'Personalization gaps', description: 'Limited ability to deliver personalized recommendations and tailored experiences.' },
      { title: 'Revenue management challenges', description: 'Difficulty optimizing occupancy rates, pricing, and revenue across properties.' },
    ],
    solutions: [
      { title: 'AI-powered dynamic pricing engine', description: 'Real-time pricing optimization based on demand, competition, and market conditions.', metric: '25% revenue increase' },
      { title: 'Modern booking platform', description: 'Cloud-based reservation system with seamless booking, payments, and confirmation.', metric: '50% faster bookings' },
      { title: 'AI chatbot and virtual assistant', description: '24/7 customer support with instant responses to booking, cancellation, and inquiry requests.', metric: '80% query resolution' },
      { title: 'Personalization engine', description: 'Machine learning algorithms delivering personalized travel recommendations and offers.', metric: '40% higher conversion' },
      { title: 'Revenue management dashboard', description: 'Real-time analytics and insights for optimizing pricing, occupancy, and revenue.', metric: '30% profit growth' },
    ]
  },
  {
    id: 'nonprofit',
    title: 'Nonprofit Organizations',
    eyebrow: 'Nonprofit & Social Impact',
    headline: 'Technology solutions that amplify impact and streamline operations for nonprofit organizations.',
    industryList: ['Charities', 'Foundations', 'NGOs', 'Social Enterprises', 'Community Organizations', 'Advocacy Groups'],
    issues: [
      { title: 'Donor management complexity', description: 'Difficulty tracking donors, donations, and engagement across multiple channels.' },
      { title: 'Fundraising inefficiencies', description: 'Manual processes for campaigns, events, and donation processing slow down operations.' },
      { title: 'Volunteer coordination challenges', description: 'Lack of tools for recruiting, scheduling, and managing volunteers effectively.' },
      { title: 'Impact measurement limitations', description: 'Inability to track and report on program outcomes and social impact.' },
      { title: 'Limited digital presence', description: 'Outdated websites and poor online engagement reduce visibility and donations.' },
    ],
    solutions: [
      { title: 'Comprehensive donor management system', description: 'Centralized platform tracking donors, donations, and engagement history.', metric: '50% better retention' },
      { title: 'Digital fundraising platform', description: 'Online donation processing, campaign management, and event registration system.', metric: '60% more donations' },
      { title: 'Volunteer management platform', description: 'Recruitment, scheduling, communication, and recognition tools for volunteers.', metric: '40% more volunteers' },
      { title: 'Impact analytics dashboard', description: 'Real-time tracking and reporting on program outcomes and social impact metrics.', metric: '80% better reporting' },
      { title: 'Modern nonprofit website', description: 'Engaging, mobile-responsive website with donation integration and storytelling tools.', metric: '3x more engagement' },
    ]
  },
  {
    id: 'fashion-lifestyle',
    title: 'Fashion & Lifestyle',
    eyebrow: 'Fashion & Lifestyle Brands',
    headline: 'Digital solutions that elevate fashion brands and enhance customer shopping experiences.',
    industryList: ['Fashion Retailers', 'Luxury Brands', 'Apparel Manufacturers', 'Accessories', 'Beauty Brands', 'Lifestyle Products'],
    issues: [
      { title: 'Trend forecasting challenges', description: 'Difficulty predicting fashion trends and consumer preferences accurately.' },
      { title: 'Inventory management complexity', description: 'Managing seasonal inventory, sizes, and styles across multiple channels.' },
      { title: 'Size and fit issues', description: 'High return rates due to size mismatches and lack of virtual try-on capabilities.' },
      { title: 'Limited personalization', description: 'Inability to deliver personalized styling recommendations and curated experiences.' },
      { title: 'Visual search limitations', description: 'Customers struggle to find similar products or styles through traditional search.' },
    ],
    solutions: [
      { title: 'AI trend forecasting platform', description: 'Machine learning models analyzing social media, runway shows, and consumer data for trend prediction.', metric: '35% better accuracy' },
      { title: 'Intelligent inventory management', description: 'Real-time inventory tracking, demand forecasting, and automated replenishment across channels.', metric: '30% less overstock' },
      { title: 'Virtual try-on and AR fitting', description: 'Augmented reality technology allowing customers to visualize products before purchase.', metric: '50% fewer returns' },
      { title: 'Personalized styling engine', description: 'AI-powered recommendations based on style preferences, body type, and purchase history.', metric: '40% higher AOV' },
      { title: 'Visual search technology', description: 'Image recognition and visual search enabling customers to find similar products instantly.', metric: '60% better discovery' },
    ]
  },
  {
    id: 'food-beverage',
    title: 'Food & Beverage',
    eyebrow: 'Food & Beverage Industry',
    headline: 'Technology solutions that optimize operations and enhance customer experiences in the food industry.',
    industryList: ['Restaurants', 'Food Service', 'Beverage Companies', 'Food Manufacturing', 'Catering', 'Food Delivery'],
    issues: [
      { title: 'Order management inefficiencies', description: 'Manual order taking and processing leads to errors and delays.' },
      { title: 'Inventory and waste management', description: 'Difficulty tracking ingredients, expiration dates, and reducing food waste.' },
      { title: 'Delivery coordination challenges', description: 'Managing multiple delivery platforms and optimizing delivery routes.' },
      { title: 'Customer experience gaps', description: 'Long wait times, order errors, and lack of personalization reduce satisfaction.' },
      { title: 'Quality control limitations', description: 'Manual inspection processes and lack of real-time quality monitoring.' },
    ],
    solutions: [
      { title: 'Integrated POS and ordering system', description: 'Unified platform for in-house, online, and mobile ordering with real-time synchronization.', metric: '50% faster service' },
      { title: 'Smart inventory management', description: 'AI-powered demand forecasting, automated ordering, and waste reduction analytics.', metric: '35% less waste' },
      { title: 'Delivery management platform', description: 'Centralized system managing orders from multiple platforms with route optimization.', metric: '40% faster delivery' },
      { title: 'Customer engagement platform', description: 'Loyalty programs, personalized offers, and mobile ordering for enhanced experience.', metric: '60% higher retention' },
      { title: 'Quality control automation', description: 'IoT sensors and AI monitoring food quality, temperature, and safety compliance.', metric: '90% fewer issues' },
    ]
  },
  {
    id: 'sports-fitness',
    title: 'Sports & Fitness',
    eyebrow: 'Sports & Fitness Industry',
    headline: 'Technology solutions that enhance athletic performance and optimize fitness operations.',
    industryList: ['Fitness Centers', 'Sports Teams', 'Athletic Brands', 'Sports Analytics', 'Wearable Tech', 'Sports Media'],
    issues: [
      { title: 'Performance tracking limitations', description: 'Lack of comprehensive tools for monitoring athlete performance and progress.' },
      { title: 'Member engagement challenges', description: 'Difficulty keeping gym members motivated and reducing churn rates.' },
      { title: 'Injury prevention gaps', description: 'Limited ability to predict and prevent injuries through data analysis.' },
      { title: 'Facility management inefficiencies', description: 'Manual processes for scheduling, equipment maintenance, and staff management.' },
      { title: 'Fan engagement limitations', description: 'Inability to deliver personalized content and experiences to sports fans.' },
    ],
    solutions: [
      { title: 'Performance analytics platform', description: 'Comprehensive tracking of athlete metrics, progress, and performance insights.', metric: '40% better performance' },
      { title: 'Member engagement mobile app', description: 'Personalized workout plans, progress tracking, and social features for members.', metric: '50% higher retention' },
      { title: 'AI injury prediction system', description: 'Machine learning models analyzing movement patterns and biometric data to prevent injuries.', metric: '60% fewer injuries' },
      { title: 'Smart facility management system', description: 'Automated scheduling, equipment tracking, and maintenance management platform.', metric: '35% efficiency gain' },
      { title: 'Fan engagement platform', description: 'Personalized content, live stats, and interactive experiences for sports fans.', metric: '3x more engagement' },
    ]
  },
];

/* Authentic SAP Consulting, Implementation & Corporate Training page content for Code Lemon Technologies Private Limited */

export const sapImages = {
  heroEnterprise: {
    src: '/Image/SAP images/sap-hero-enterprise.webp',
    alt: 'Enterprise SAP systems consultant reviewing cloud infrastructure and server racks on a tablet',
    width: 1400,
    height: 935,
  },
  businessSuite: {
    src: '/Image/SAP images/Cloud-Ready SAP Business Suite_ Intelligent, Scalable, AI-Powered.webp',
    alt: 'Cloud-Ready SAP Business Suite architecture illustrating intelligent, scalable enterprise technology',
    width: 528,
    height: 418,
  },
  consultingTeam: {
    src: '/Image/SAP images/Consultant SAP fonctionnel _ Consultante SAP fonctionnelle _ Formation, Salaire & Débouchés Belgique 2025.webp',
    alt: 'SAP functional and technical consultants collaborating around enterprise workflow screens',
    width: 1024,
    height: 1024,
  },
  cloudOperations: {
    src: '/Image/SAP images/运维现代化_云运维-华为云.webp',
    alt: 'Enterprise cloud operations and SAP BASIS monitoring command center with real-time system telemetry',
    width: 1119,
    height: 860,
  },
};

export const sapHeroContent = {
  kicker: 'Code Lemon Technologies Private Limited',
  title: 'SAP Consulting & Corporate Training',
  subtitle: 'Empowering Businesses. Developing SAP Professionals.',
  paragraphs: [
    'Code Lemon Technologies Private Limited delivers SAP consulting, implementation, system administration, and professional training solutions. We help businesses strengthen their enterprise technology while preparing the next generation of SAP professionals through practical training, internships, and industry-oriented learning.',
  ],
  primaryCta: {
    label: 'Explore Our Services',
    to: '#sap-consulting',
  },
  secondaryCta: {
    label: 'Join Our Training',
    to: '/contact?subject=SAP+Corporate+Training+%26+Fresher+Program',
  },
  highlights: [
    { label: 'Global Markets', value: 'India • USA • Intl' },
    { label: 'Delivery Scope', value: 'Implementation to L1–L3' },
    { label: 'Talent Model', value: '3-Stage Fresher Path' },
  ],
};

export const sapConsultingSection = {
  label: '1. SAP Consulting & Enterprise Solutions',
  title: 'Driving Business Transformation Through SAP Technology',
  paragraphs: [
    'At Code Lemon Technologies, we understand that SAP is more than an enterprise software platform. It is a critical business ecosystem that connects finance, procurement, supply chain, manufacturing, human resources, and business operations.',
    'Our SAP consulting approach focuses on understanding business requirements, supporting technology implementation, optimizing existing SAP environments, and providing ongoing technical assistance throughout the SAP system lifecycle.',
    'We work with global business requirements to deliver structured SAP consulting and technical support services that help organizations improve operational efficiency, system reliability, and business process integration.',
  ],
  capabilitiesTitle: 'Our SAP Consulting Capabilities',
  capabilities: [
    {
      id: 'implementation',
      code: '01',
      stageLabel: 'Plan & Deploy',
      badge: 'DEV → QAS → PRD',
      icon: 'fas fa-sitemap',
      title: 'SAP Implementation & Deployment Support',
      summary: 'Coordinated landscape planning, configuration, and technical handover across DEV, QAS, and PRD.',
      lanes: [
        { code: 'BLUEPRINT', title: 'Requirement & Landscape', sub: 'Business & infra planning' },
        { code: 'DEV / QAS', title: 'Install & Configure', sub: 'System setup & QA alignment' },
        { code: 'PRD', title: 'Go-Live & Handover', sub: 'Docs & technical transition' },
      ],
      points: [
        'Implementation planning, technical coordination, and landscape architecture.',
        'Business requirement alignment and system configuration support.',
        'System installation and deployment across DEV, QAS, and PRD.',
        'Complete implementation documentation and technical handover.',
      ],
    },
    {
      id: 'application-support',
      code: '02',
      stageLabel: 'Administer & Monitor',
      badge: 'BASIS • TMS • Security',
      icon: 'fas fa-server',
      title: 'SAP Application & Technical Support',
      summary: 'Continuous BASIS administration, TMS control, user security, and proactive system health checks.',
      lanes: [
        { code: 'BASIS', title: 'System & Performance', sub: 'Monitoring & troubleshooting' },
        { code: 'TMS / KERNEL', title: 'Landscape Control', sub: 'Refreshes, copies & upgrades' },
        { code: 'SECURITY', title: 'Auth & Health Checks', sub: 'User admin & backup checks' },
      ],
      points: [
        'SAP BASIS administration, performance monitoring, and troubleshooting.',
        'Transport Management System (TMS), system refresh, and system copy.',
        'Kernel upgrades, technical upgrades, and landscape maintenance.',
        'User administration, authorizations, security, and backup health checks.',
      ],
    },
    {
      id: 'migration',
      code: '03',
      stageLabel: 'Modernize & Migrate',
      badge: 'OS / DB & Patching',
      icon: 'fas fa-exchange-alt',
      title: 'SAP Migration & System Maintenance',
      summary: 'Structured OS/DB migrations, system copies, patching, and post-migration stabilization.',
      lanes: [
        { code: 'ASSESS', title: 'Migration Planning', sub: 'Homogeneous & hetero copy' },
        { code: 'MIGRATE', title: 'OS / DB & Patches', sub: 'Upgrades & stack modernization' },
        { code: 'STABILIZE', title: 'Post-Migration QA', sub: 'Validation & tuning' },
      ],
      points: [
        'SAP migration planning with homogeneous and heterogeneous copy support.',
        'Database and operating system migration coordination.',
        'SAP landscape modernization, upgrades, and patch management.',
        'Post-migration validation and production stabilization support.',
      ],
    },
    {
      id: 'production-support',
      code: '04',
      stageLabel: 'Sustain & Optimize',
      badge: 'L1–L3 • SLA • RCA',
      icon: 'fas fa-shield-alt',
      title: 'SAP Production Support & Maintenance',
      summary: 'SLA-driven L1, L2, and L3 coordination, root cause analysis, and release governance.',
      lanes: [
        { code: 'L1 – L3', title: 'Incident & Requests', sub: 'Scope-based support tiers' },
        { code: 'RCA', title: 'Root Cause & Tuning', sub: 'Production monitoring' },
        { code: 'RELEASE', title: 'Change & SLA Control', sub: 'Structured release governance' },
      ],
      points: [
        'L1, L2, and L3 technical support and incident request management.',
        'Production system monitoring and Root Cause Analysis (RCA).',
        'Performance optimization and structured issue resolution.',
        'Change Management, Release Management, and SLA-driven processes.',
      ],
    },
  ],
};

export const sapGlobalSection = {
  label: '2. SAP Consulting for Global Clients',
  title: 'Global SAP Delivery Across India, USA & International Markets',
  summary:
    'We support organizations across every stage of their SAP journey—from implementation planning and deployment to dependable production support and continuous optimization.',
  regions: [
    {
      id: 'india',
      name: 'India',
      role: 'Delivery & Corporate Training Hub',
      detail: 'Enterprise SAP implementation teams, BASIS operations, and corporate talent development.',
    },
    {
      id: 'usa',
      name: 'United States',
      role: 'Enterprise & Fresher Program',
      detail: 'Client consulting engagements, landscape modernization, and SAP fresher career pathways.',
    },
    {
      id: 'intl',
      name: 'International Markets',
      role: 'Cross-Border Consulting',
      detail: 'Structured SAP support methodologies, technical documentation, and long-term partnerships.',
    },
  ],
  deliveryPillars: [
    {
      title: 'Structured Methodology',
      detail: 'Client-specific requirements backed by clean technical documentation and reporting.',
    },
    {
      title: 'Operational Continuity',
      detail: 'Stable enterprise SAP landscapes tuned for reliability and sustained performance.',
    },
    {
      title: 'Long-Term Partnership',
      detail: 'Dependable global consulting support across every stage of the SAP lifecycle.',
    },
  ],
  engagementTitle: '6-Stage Engagement Model',
  engagementStages: [
    {
      step: '01',
      short: 'Requirement',
      title: 'Requirement Analysis & Consultation',
      detail: 'Aligning business goals, functional scope, and technical landscape requirements.',
    },
    {
      step: '02',
      short: 'Planning',
      title: 'SAP Implementation & Technical Planning',
      detail: 'Structuring DEV, QAS, and PRD architecture, timelines, and technical dependencies.',
    },
    {
      step: '03',
      short: 'Deployment',
      title: 'System Deployment & Configuration Support',
      detail: 'Executing installation, system configuration, and technical readiness checks.',
    },
    {
      step: '04',
      short: 'Go-Live',
      title: 'Testing & Go-Live Assistance',
      detail: 'Supporting integration testing, transport movement, and production cutover.',
    },
    {
      step: '05',
      short: 'Post-Live',
      title: 'Post-Implementation Support',
      detail: 'Stabilizing operations with L1/L2/L3 incident coordination and technical handover.',
    },
    {
      step: '06',
      short: 'Optimize',
      title: 'Continuous Monitoring & Optimization',
      detail: 'Ongoing performance tuning, health checks, patching, and SLA governance.',
    },
  ],
};

export const sapTrainingSection = {
  label: '3. SAP Corporate Training & Professional Development',
  title: 'Industry-Oriented SAP Training Designed Around Real Business Environments',
  paragraphs: [
    'The demand for SAP-skilled professionals continues to create opportunities across IT services, manufacturing, semiconductor, banking, financial services, retail, logistics, and other enterprise industries.',
    'However, learning SAP transactions alone is not enough to become an industry-ready SAP professional.',
    'At Code Lemon Technologies, our corporate training methodology focuses on combining structured technical education, SAP software practice, business-process understanding, and practical project-oriented learning.',
    'Our training programs are designed to help students, fresh graduates, working professionals, and career aspirants develop the technical knowledge and professional confidence required to pursue opportunities in the SAP ecosystem.',
  ],
  industries: [
    'IT Services',
    'Manufacturing',
    'Semiconductor',
    'Banking & Financial Services',
    'Retail',
    'Logistics',
  ],
  modulesTitle: 'SAP Training Modules',
  modulesIntro: 'Depending on the selected learning track, our programs may cover:',
  modulesFooter: 'Each learning track is designed with module-specific curriculum, practical exercises, and industry-oriented scenarios.',
  modules: [
    {
      name: 'SAP BASIS Administration',
      category: 'Technical & Infrastructure',
      icon: 'fas fa-cogs',
      focus: 'Landscape management, TMS, kernel upgrades, system copies, and production monitoring.',
    },
    {
      name: 'SAP FICO',
      category: 'Functional',
      icon: 'fas fa-chart-line',
      focus: 'Financial accounting and controlling workflows integrated across enterprise operations.',
    },
    {
      name: 'SAP MM',
      category: 'Functional',
      icon: 'fas fa-boxes',
      focus: 'Procurement, inventory management, and materials valuation business processes.',
    },
    {
      name: 'SAP SD',
      category: 'Functional',
      icon: 'fas fa-shipping-fast',
      focus: 'Order-to-cash cycles, pricing, delivery processing, and customer billing workflows.',
    },
    {
      name: 'SAP ABAP',
      category: 'Development',
      icon: 'fas fa-code',
      focus: 'Enterprise application development, reports, enhancements, and debugging practices.',
    },
    {
      name: 'SAP HANA',
      category: 'Platform & Database',
      icon: 'fas fa-database',
      focus: 'In-memory database architecture, monitoring, and high-performance data administration.',
    },
    {
      name: 'SAP S/4HANA Fundamentals',
      category: 'Next-Gen ERP',
      icon: 'fas fa-layer-group',
      focus: 'Modern SAP suite architecture, digital core concepts, and enterprise transitions.',
    },
    {
      name: 'SAP System Administration',
      category: 'Technical & Infrastructure',
      icon: 'fas fa-user-shield',
      focus: 'User administration, authorizations, background jobs, and operational health checks.',
    },
    {
      name: 'SAP Technical Support & Administration',
      category: 'Operations & Support',
      icon: 'fas fa-headset',
      focus: 'Incident troubleshooting, root cause analysis, SLA workflows, and change management.',
    },
  ],
};

export const sapFresherSection = {
  label: '4. SAP Fresher Corporate Training & Internship Program',
  title: 'From SAP Beginner to Project-Oriented SAP Professional',
  announcement: 'Introducing the Code Lemon SAP Fresher Development Program in India and the USA.',
  paragraphs: [
    'We have introduced a structured SAP Fresher Program to help aspiring SAP professionals gain practical knowledge, technical exposure, and an understanding of how SAP operates in corporate environments.',
    'The program is designed to bridge the gap between academic learning and enterprise-level SAP technology requirements.',
  ],
  pillarsLead: 'Unlike conventional classroom-only training, our learning approach combines:',
  pillars: [
    'Corporate SAP Training',
    'Structured Internship Program',
    'SAP Software Hands-on Practice',
    'Real-Time Business Scenario Exercises',
    'Technical Assignments & Case Studies',
    'SAP Support Project Learning Opportunities',
    'Professional Mentorship & Career Preparation',
  ],
  objective: 'Our objective is to provide participants with a learning environment where they can understand how SAP consultants work, how enterprise systems are managed, and how technical issues are approached in real business situations.',
  stagesTitle: 'Our Three-Stage SAP Fresher Development Model',
  stages: [
    {
      stage: 'STAGE 1',
      title: 'Corporate SAP Training',
      summary: 'Build a strong technical foundation through structured corporate training delivered by experienced trainers and industry professionals.',
      lead: 'Learning activities include:',
      activities: [
        'SAP architecture and landscape fundamentals.',
        'Module-specific technical training.',
        'Understanding SAP enterprise environments.',
        'Transaction codes and system navigation.',
        'Practical demonstrations and guided exercises.',
        'Corporate workflows and documentation practices.',
        'Technical troubleshooting fundamentals.',
      ],
    },
    {
      stage: 'STAGE 2',
      title: 'Internship & SAP Software Practice',
      summary: 'Move beyond theoretical learning through supervised internship activities and hands-on SAP software practice.',
      lead: 'Participants get opportunities to:',
      activities: [
        'Practise in available SAP software environments.',
        'Understand SAP system architecture and administration.',
        'Execute guided practical exercises.',
        'Work on simulated business scenarios.',
        'Perform module-specific technical assignments.',
        'Understand incident management and troubleshooting.',
        'Prepare technical documentation and reports.',
      ],
    },
    {
      stage: 'STAGE 3',
      title: 'SAP Support Project & Practical Exposure',
      summary: 'Develop an understanding of how SAP support teams work in enterprise environments through structured project-oriented learning.',
      lead: 'Subject to project availability, eligibility, and client authorization, selected participants may get opportunities to:',
      activities: [
        'Participate in supervised SAP support project activities.',
        'Understand real-world support workflows.',
        'Work on practical technical assignments.',
        'Learn incident classification and resolution processes.',
        'Understand production support methodologies.',
        'Prepare Root Cause Analysis documentation.',
        'Experience project reporting and client communication.',
        'Learn corporate delivery standards and professional practices.',
      ],
      disclaimer: 'Note: Client-facing assignments and access to live production systems are subject to client approval, confidentiality requirements, project availability, and applicable security policies. Training simulations and supervised practice environments may be used wherever live-system access is not authorized.',
    },
  ],
};

export const sapPracticalSection = {
  label: '5. Practical SAP Learning – Beyond Classroom Training',
  title: 'Learn SAP the Way It Works in the Industry',
  intro: 'Our practical learning methodology is designed around the technical situations and business requirements that SAP professionals may encounter during their careers.',
  listLead: 'For example, SAP BASIS participants may learn through guided exercises involving:',
  exercises: [
    {
      name: 'SAP System Installation & Configuration',
      domain: 'landscape',
      tcode: 'SGEN / RZ10',
    },
    {
      name: 'SAP Instance and Landscape Management',
      domain: 'landscape',
      tcode: 'SM51 / AL08',
    },
    {
      name: 'SAP User Administration',
      domain: 'landscape',
      tcode: 'SU01 / PFCG',
    },
    {
      name: 'Transport Management System (TMS)',
      domain: 'landscape',
      tcode: 'STMS',
    },
    {
      name: 'Kernel Upgrade Procedures',
      domain: 'upgrades',
      tcode: 'SAPCAR / R3trans',
    },
    {
      name: 'SAP System Copy and Refresh',
      domain: 'upgrades',
      tcode: 'SWPM / BDLS',
    },
    {
      name: 'Background Job Monitoring',
      domain: 'monitoring',
      tcode: 'SM37',
    },
    {
      name: 'Database Monitoring',
      domain: 'monitoring',
      tcode: 'DB02 / DBACOCKPIT',
    },
    {
      name: 'SAP Performance Analysis',
      domain: 'monitoring',
      tcode: 'ST03N / ST06',
    },
    {
      name: 'Troubleshooting and System Logs',
      domain: 'monitoring',
      tcode: 'SM21 / ST22',
    },
    {
      name: 'Backup and Recovery Concepts',
      domain: 'upgrades',
      tcode: 'BRTOOLS / DB13',
    },
    {
      name: 'Production Support Scenarios',
      domain: 'upgrades',
      tcode: 'L1–L3 / RCA',
    },
  ],
  closingParagraphs: [
    'Participants are encouraged to understand not only the technical execution but also the business impact, troubleshooting methodology, documentation, and communication involved in enterprise SAP operations.',
    'Our focus is to develop professionals who can understand technical problems, follow structured procedures, and contribute effectively to SAP support and consulting teams.',
  ],
};

export const sapWhyChooseSection = {
  label: '6. Why Choose Code Lemon Technologies?',
  title: 'A Learning & Consulting Ecosystem Connecting Training with Industry',
  intro: 'What makes our approach different is the integration of enterprise consulting knowledge, structured corporate training, and practical technology learning.',
  reasons: [
    {
      icon: 'fas fa-globe',
      title: 'Global Business Perspective',
      description: 'Exposure to enterprise technology requirements and consulting methodologies relevant to Indian, US, and international markets.',
    },
    {
      icon: 'fas fa-chalkboard-teacher',
      title: 'Corporate Training Methodology',
      description: 'Structured training designed around professional SAP environments, business processes, and industry expectations.',
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'Hands-on SAP Software Practice',
      description: 'Practical exercises in available SAP software environments to strengthen technical understanding.',
    },
    {
      icon: 'fas fa-briefcase',
      title: 'Internship Opportunities',
      description: 'A structured internship pathway for participants to gain professional learning experience.',
    },
    {
      icon: 'fas fa-project-diagram',
      title: 'Project-Oriented Learning',
      description: 'Opportunities to understand SAP support project workflows through supervised practical assignments, subject to availability.',
    },
    {
      icon: 'fas fa-layer-group',
      title: 'Industry-Relevant Curriculum',
      description: 'Training content aligned with the technical skills and knowledge expected in SAP consulting and support roles.',
    },
    {
      icon: 'fas fa-user-tie',
      title: 'Career Development Focus',
      description: 'Professional development through technical assignments, interview preparation, communication skills, and corporate readiness.',
    },
  ],
};

export const sapEligibilitySection = {
  label: '7. Who Can Join Our SAP Fresher Program?',
  title: 'Eligibility & Candidate Profiles',
  lead: 'Our SAP training and internship programs are suitable for:',
  profiles: [
    { label: 'B.Tech / B.E. Graduates.', group: 'graduates' },
    { label: 'BCA / MCA Graduates.', group: 'graduates' },
    { label: 'B.Sc. / M.Sc. Graduates.', group: 'graduates' },
    { label: 'B.Com / M.Com Graduates interested in SAP functional modules.', group: 'graduates' },
    { label: 'MBA and Management Graduates.', group: 'graduates' },
    { label: 'Freshers aspiring to enter the SAP industry.', group: 'graduates' },
    { label: 'IT Professionals looking to specialize in SAP technologies.', group: 'professionals' },
    { label: 'Working Professionals planning a career transition into SAP.', group: 'professionals' },
    { label: 'Candidates interested in SAP BASIS, FICO, MM, SD, ABAP, and HANA.', group: 'tracks' },
  ],
  note: 'No prior professional SAP project experience is required for the beginner-level learning tracks, although eligibility and prerequisites may vary by module.',
};

export const sapCommitmentSection = {
  label: '8. Our Commitment',
  title: 'Building SAP Knowledge. Developing Enterprise Technology Professionals.',
  paragraphs: [
    'At Code Lemon Technologies Private Limited, we believe that the future of enterprise technology depends on both strong consulting capabilities and skilled professionals.',
    'Through our SAP consulting services, we aim to help businesses manage their SAP technology requirements across implementation, maintenance, and support stages.',
    'Through our corporate training, internship, and project-oriented learning programs, we aim to prepare aspiring SAP professionals with the practical understanding and professional skills needed to pursue careers in the SAP ecosystem.',
    'We are committed to creating opportunities where learning meets practical application and technical knowledge develops into professional capability.',
  ],
};

export const sapFinalCtaSection = {
  label: '9. Start Your SAP Journey with Code Lemon Technologies',
  title: 'Start Your SAP Journey with Code Lemon Technologies',
  business: {
    heading: 'For Businesses – SAP Consulting & Enterprise Support',
    copy: 'Looking for SAP implementation assistance, technical administration, system maintenance, or SAP support services? Connect with our team to discuss your SAP technology requirements and explore potential consulting engagement opportunities.',
    ctaLabel: 'Discuss Your SAP Consulting Requirements',
    to: '/contact?subject=SAP+Consulting+Requirements',
  },
  students: {
    heading: 'For Students & Aspiring SAP Professionals – SAP Fresher Program',
    copy: 'Want to build a career in SAP? Join our SAP Corporate Training, Internship & Support Project Learning Program and take your first step towards becoming an SAP professional.',
    ctaLabel: 'Enrol in SAP Fresher Program',
    to: '/contact?subject=SAP+Fresher+Program+Enrollment',
  },
  companyName: 'Code Lemon Technologies Private Limited',
  tagline: 'Global SAP Consulting | Corporate Training | Internship | Project-Oriented Learning',
};

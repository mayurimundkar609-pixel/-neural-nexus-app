export interface SkillNode {
  id: string;
  name: string;
  category: 'Programming' | 'Computer Science' | 'Artificial Intelligence' | 'Development' | 'Emerging Technologies';
  level: 'Beginner' | 'Learning' | 'Fundamentals' | 'Exploring';
  description: string;
  focusAreas: string[];
}

export interface ProjectArchitectureNode {
  id: string;
  label: string;
  detail: string;
  scope: 'current' | 'future';
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  implementationStatus: string;
  shortExplanation: string;
  demoUrl?: string;
  image?: string;
  imageFallbackLabel: string;
  confirmedTechnologies: string[];
  hasUnconfirmedTechPlaceholder: boolean;
  techPlaceholderNote?: string;
  problemStatement: string;
  objectives: string[];
  proposedSolution: string;
  actualImplementation: string;
  futureHardwareScope: string[];
  myContribution: string;
  challenges: string[];
  learningOutcomes: string[];
  architectureNodes: ProjectArchitectureNode[];
  videoDemoPlaceholder: string;
}

export interface CertificateEntry {
  id: string;
  issuer: string;
  title: string;
  issueDate: string;
  verificationUrl: string;
  imagePlaceholderLabel: string;
  isPlaceholder: boolean;
}

export interface AchievementEntry {
  id: string;
  title: string;
  context: string;
  detail: string;
  category: 'Academic' | 'Project' | 'Certification';
  isEditablePlaceholder?: boolean;
}

export interface JourneyMilestone {
  id: string;
  stage: string;
  title: string;
  status: 'Completed Foundation' | 'In Progress' | 'Ongoing Focus' | 'Future Goal';
  dateLabel: string;
  summary: string;
  tags: string[];
}

export interface CodingProfile {
  id: string;
  platform: 'GitHub' | 'LeetCode' | 'HackerRank' | 'Kaggle' | 'Hugging Face';
  url: string;
  isPlaceholder: boolean;
  note: string;
}

export interface BlogPostEntry {
  id: string;
  title: string;
  category: 'Programming' | 'AI/ML' | 'IoT' | 'Web Development' | 'Project Development' | 'Learning Notes';
  dateLabel: string;
  tags: string[];
  summary: string;
  content: string;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  brand: 'NEURAL NEXUS',
  brandTagline: 'The Future of Intelligent Engineering',
  name: 'Mayuri Mundkar',
  role: 'Aspiring AI Software Engineer',
  educationSummary: 'Second-Year B.Tech Computer Engineering',
  college: 'Dr. D. Y. Patil College of Engineering and Innovation',
  campus: 'Varale Campus, Talegaon Dabhade',
  cgpa: '8.16',
  location: 'Maharashtra, India',
  email: 'mayurimundkar609@gmail.com',
  githubUrl: 'https://github.com/mayurimundkar609-pixel',
  githubUsername: 'mayurimundkar609-pixel',
  linkedinUrl: 'https://www.linkedin.com/in/mayuri-mundkar-119822396/',
  existingPortfolioUrl: 'https://mayurimundkar609-pixel.github.io/mayuri-mundkar-portfolio/',
  whatsappPlaceholder: '[Placeholder: Add WhatsApp number when ready]',
  careerObjective:
    'Become an AI Software Engineer and develop intelligent, useful technology solutions.',
  heroHeadline: "Hello, I'm Mayuri Mundkar.",
  heroSubheadline: 'Building My Future in Artificial Intelligence.',
  heroSupporting:
    'Computer Engineering student exploring programming, AI, IoT and intelligent software solutions.',
  portraitImage: '/src/assets/images/mayuri_portrait_placeholder_1796914384208.jpg',
  heroVisualImage: '/src/assets/images/hero_neural_nexus_1796914383574.jpg',
  interests: ['Emerging Technologies', 'Japanese Language Learning', 'Intelligent Software Systems'],
} as const;

export const SKILL_NODES: SkillNode[] = [
  {
    id: 'c-lang',
    name: 'C',
    category: 'Programming',
    level: 'Learning',
    description: 'Core procedural programming, pointers, memory concepts, and structured problem solving.',
    focusAreas: ['Control flow', 'Arrays & pointers', 'Foundational logic'],
  },
  {
    id: 'cpp-lang',
    name: 'C++',
    category: 'Programming',
    level: 'Learning',
    description: 'Object-oriented concepts and standard problem-solving syntax building on C fundamentals.',
    focusAreas: ['OOP basics', 'Functions & classes', 'Algorithm practice'],
  },
  {
    id: 'python-lang',
    name: 'Python',
    category: 'Programming',
    level: 'Beginner',
    description: 'Early-stage programming journey toward scripting, data handling, and future AI workflows.',
    focusAreas: ['Syntax fundamentals', 'Lists & dictionaries', 'AI pathway preparation'],
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'Computer Science',
    level: 'Learning',
    description: 'Building algorithmic thinking and structured problem decomposition for software engineering.',
    focusAreas: ['Arrays & linked structures', 'Searching & sorting', 'Complexity basics'],
  },
  {
    id: 'ai-ml',
    name: 'AI / ML Fundamentals',
    category: 'Artificial Intelligence',
    level: 'Fundamentals',
    description: 'Understanding core artificial intelligence and machine learning concepts and real-world applications.',
    focusAreas: ['Core ML concepts', 'Intelligent systems', 'Problem framing'],
  },
  {
    id: 'web-dev',
    name: 'Web Development Fundamentals',
    category: 'Development',
    level: 'Fundamentals',
    description: 'Designing structured interfaces and interactive web prototypes for academic and personal demos.',
    focusAreas: ['Frontend structure', 'Interactive dashboards', 'Web deployment'],
  },
  {
    id: 'software-dev',
    name: 'Software Development Fundamentals',
    category: 'Development',
    level: 'Fundamentals',
    description: 'Applying structured planning, modular implementation, and documentation to engineering projects.',
    focusAreas: ['System requirements', 'Modular design', 'Version control basics'],
  },
  {
    id: 'iot',
    name: 'IoT Fundamentals',
    category: 'Emerging Technologies',
    level: 'Fundamentals',
    description: 'Exploring sensor concepts, microcontroller architectures (ESP32/NodeMCU), and connected monitoring.',
    focusAreas: ['Sensor telemetry concepts', 'ESP32/NodeMCU study', 'Smart city applications'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'smart-plastic-waste',
    title: 'IoT Based Plastic Waste Management System for Smart City Application',
    shortTitle: 'Smart Plastic Waste Management',
    category: 'IoT & Smart City Simulation',
    implementationStatus: 'Live Web Simulation · Hardware Scope Proposed',
    shortExplanation:
      'Smart-city waste bin monitoring prototype simulating fill levels (empty, half, full) with full-bin alerts and a roadmap for ESP32 sensor integration.',
    demoUrl: 'https://io-t-l8e9.vercel.app/',
    image: '/src/assets/images/project_smart_waste_1796914382467.jpg',
    imageFallbackLabel: 'Smart City Plastic Waste Bin Telemetry Visual',
    confirmedTechnologies: ['Web Simulation UI', 'Manual Bin-Fill Input Logic', 'Alert Visualization'],
    hasUnconfirmedTechPlaceholder: true,
    techPlaceholderNote: 'Frontend stack details beyond live web simulation can be added here.',
    problemStatement:
      'Urban plastic waste collection often follows fixed schedules rather than actual bin capacity, leading to overflowing bins, inefficient collection routes, and unmonitored plastic accumulation.',
    objectives: [
      'Model and visualize plastic waste bin fill states clearly across Empty, Half, and Full thresholds.',
      'Trigger immediate visual alerts when a bin reaches full capacity.',
      'Establish a clear architecture separating the current software simulation from future IoT hardware deployment.',
    ],
    proposedSolution:
      'A smart-city monitoring workflow combining real-time bin-fill sensing with centralized dashboard alerts and collection routing.',
    actualImplementation:
      'Currently implemented as a live interactive web simulation allowing manual bin-fill-level input, dynamic empty/half/full progress visualization, and automatic full-bin alert triggers.',
    futureHardwareScope: [
      'Ultrasonic sensor integration for automated distance/fill measurement',
      'ESP32 / NodeMCU microcontroller data acquisition',
      'Wi-Fi telemetry transmission to cloud monitoring',
      'Automated mobile alerts for sanitation operators',
      'GPS-based waste collection routing',
    ],
    myContribution:
      'Designed the simulation workflow, fill-level threshold logic, progress states, alert visualization, and hardware-expansion architecture.',
    challenges: [
      'Bridging hardware-free software simulation cleanly with realistic future sensor constraints.',
      'Making fill thresholds unambiguous for operators at a glance.',
    ],
    learningOutcomes: [
      'Separating simulated inputs from physical IoT telemetry pipelines.',
      'Designing state-driven alert interfaces for civic infrastructure.',
    ],
    architectureNodes: [
      {
        id: 'sw-1',
        label: 'Manual Fill-Level Input',
        detail: 'Simulated capacity percentage entered in the web dashboard',
        scope: 'current',
      },
      {
        id: 'sw-2',
        label: 'Threshold Classifier',
        detail: 'Evaluates Empty, Half, or Full bin states',
        scope: 'current',
      },
      {
        id: 'sw-3',
        label: 'Progress & Full-Bin Alert UI',
        detail: 'Displays live progress visualization and warning state',
        scope: 'current',
      },
      {
        id: 'sw-4',
        label: 'Ultrasonic + ESP32 / NodeMCU',
        detail: 'Proposed physical sensor node over Wi-Fi',
        scope: 'future',
      },
      {
        id: 'sw-5',
        label: 'Cloud Monitor, Mobile Alerts & GPS',
        detail: 'Proposed cloud sync, push alerts, and collection routing',
        scope: 'future',
      },
    ],
    videoDemoPlaceholder: '[Placeholder: Add recorded walkthrough video or live hardware prototype clip when ready]',
  },
  {
    id: 'personal-adviser-bot',
    title: 'Personal Adviser Bot',
    shortTitle: 'Personal Adviser Bot',
    category: 'Conversational Web Application',
    implementationStatus: 'Live Deployed Web Demo',
    shortExplanation:
      'Deployed personal finance adviser web application providing interactive guidance; internal implementation details are preserved as editable placeholders.',
    demoUrl: 'https://personal-finance-advisor-bot-ten.vercel.app/',
    imageFallbackLabel: 'Personal Adviser Bot Interactive Interface',
    confirmedTechnologies: ['Deployed Web Interface'],
    hasUnconfirmedTechPlaceholder: true,
    techPlaceholderNote:
      '[Placeholder: Add confirmed programming language, framework, and advisory logic details here]',
    problemStatement:
      'Students and everyday users often need an approachable, structured interface to explore basic personal finance questions and guidance.',
    objectives: [
      'Provide an accessible web-based personal advisory interaction flow.',
      'Deliver clear responses through a lightweight browser experience.',
    ],
    proposedSolution:
      'A dedicated conversational personal adviser interface hosted on the web for direct user interaction.',
    actualImplementation:
      'Deployed as a live web application accessible via Vercel. Specific internal backend, model, or rule-engine details are intentionally left as placeholders until documented.',
    futureHardwareScope: [
      '[Placeholder: Document planned AI/NLP enhancements or persistent budgeting features]',
    ],
    myContribution:
      '[Placeholder: Specify exact design, frontend, and advisory prompt/logic contributions]',
    challenges: [
      '[Placeholder: Document key development or UX challenges encountered during building]',
    ],
    learningOutcomes: [
      'Deploying and testing an interactive web application end-to-end on Vercel.',
      '[Placeholder: Add specific technical takeaways once documented]',
    ],
    architectureNodes: [
      {
        id: 'pa-1',
        label: 'User Query Interface',
        detail: 'Live web application hosted at personal-finance-advisor-bot-ten.vercel.app',
        scope: 'current',
      },
      {
        id: 'pa-2',
        label: 'Advisory Response Flow',
        detail: '[Placeholder: Document confirmed rule or AI processing layer]',
        scope: 'current',
      },
      {
        id: 'pa-3',
        label: 'Structured Output Display',
        detail: 'Presents personal advisory guidance in browser',
        scope: 'current',
      },
      {
        id: 'pa-4',
        label: 'Extended AI & Persistence',
        detail: '[Placeholder: Future personalization and analytics scope]',
        scope: 'future',
      },
    ],
    videoDemoPlaceholder: '[Placeholder: Add screen recording or interactive feature walkthrough when available]',
  },
  {
    id: 'water-pollution-alarm',
    title: 'Water Pollution Alarm System',
    shortTitle: 'Water Pollution Alarm',
    category: 'Academic IoT & Environmental Monitoring',
    implementationStatus: 'Academic Project · Sensor Architecture Exploration',
    shortExplanation:
      'Academic engineering project exploring TDS, turbidity, and ESP32-based water-quality monitoring and contamination alerting.',
    image: '/src/assets/images/project_water_pollution_1796914383224.jpg',
    imageFallbackLabel: 'Water Pollution Alarm System Probe Visual',
    confirmedTechnologies: ['ESP32 Exploration', 'TDS Sensor Concept', 'Turbidity Sensor Concept'],
    hasUnconfirmedTechPlaceholder: true,
    techPlaceholderNote: '[Placeholder: Add confirmed firmware libraries, dashboard stack, or hardware test logs]',
    problemStatement:
      'Contaminated or turbid water often goes undetected without continuous, low-cost monitoring of dissolved solids and water clarity.',
    objectives: [
      'Explore continuous water-quality sensing using Total Dissolved Solids (TDS) and turbidity metrics.',
      'Design an ESP32-centered monitoring and threshold alarm workflow.',
    ],
    proposedSolution:
      'An embedded sensor node pairing TDS and turbidity probes with an ESP32 microcontroller to flag unsafe water readings.',
    actualImplementation:
      'Academic project exploring TDS measurement, optical turbidity sensing, and ESP32-based monitoring architecture. [Placeholder: Specify whether hardware breadboard prototype or software simulation results are finalized.]',
    futureHardwareScope: [
      'Continuous cloud logging and historical water-quality trend charts',
      'Automated SMS/app threshold alerts for municipal or household tanks',
      'Solar-powered waterproof field enclosure',
    ],
    myContribution:
      'Explored sensor integration concepts (TDS and turbidity), ESP32 architecture planning, and threshold alarm design.',
    challenges: [
      'Understanding calibration sensitivity between TDS conductivity and optical turbidity readings.',
      'Designing reliable alarm thresholds to avoid false triggers.',
    ],
    learningOutcomes: [
      'Foundational understanding of water-quality parameters (TDS, turbidity).',
      'Planning microcontroller sensor pipelines with ESP32.',
    ],
    architectureNodes: [
      {
        id: 'wp-1',
        label: 'TDS Sensor Concept',
        detail: 'Measures Total Dissolved Solids concentration',
        scope: 'current',
      },
      {
        id: 'wp-2',
        label: 'Turbidity Sensor Concept',
        detail: 'Detects suspended particles & water clarity',
        scope: 'current',
      },
      {
        id: 'wp-3',
        label: 'ESP32 Processing Unit',
        detail: 'Reads sensor signals and evaluates contamination thresholds',
        scope: 'current',
      },
      {
        id: 'wp-4',
        label: 'Local Threshold Alarm',
        detail: 'Signals unsafe water-quality alert state',
        scope: 'current',
      },
      {
        id: 'wp-5',
        label: 'Cloud Telemetry & Remote Alerts',
        detail: 'Proposed remote dashboard & mobile notifications',
        scope: 'future',
      },
    ],
    videoDemoPlaceholder: '[Placeholder: Add hardware test video, circuit photos, or serial monitor screenshots]',
  },
  {
    id: 'traffic-management-system',
    title: 'Traffic Management System',
    shortTitle: 'Traffic Management System',
    category: 'Academic Urban Mobility & Analytics',
    implementationStatus: 'Academic Project · Metrics & Flow Analysis',
    shortExplanation:
      'Academic project analyzing traffic density, congestion, average speed, signal delay, and accident-rate metrics for smarter intersections.',
    image: '/src/assets/images/project_traffic_management_1796914385242.jpg',
    imageFallbackLabel: 'Traffic Management Intersection Metrics Visual',
    confirmedTechnologies: ['Traffic Metrics Modeling'],
    hasUnconfirmedTechPlaceholder: true,
    techPlaceholderNote: '[Placeholder: Add confirmed programming language, dataset, or simulation tool used]',
    problemStatement:
      'Static traffic signal timings fail to adapt to dynamic vehicle density, causing avoidable congestion, higher signal delays, reduced average speeds, and safety risks.',
    objectives: [
      'Examine core urban traffic indicators: density, congestion, average speed, signal delay, and accident-rate metrics.',
      'Explore structured ways to evaluate intersection efficiency and safer traffic flow.',
    ],
    proposedSolution:
      'A metrics-driven traffic management model that evaluates congestion and safety parameters to inform adaptive signal timing.',
    actualImplementation:
      'Academic project focused on modeling and analyzing traffic density, congestion levels, average speed, signal delay, and accident-rate metrics. [Placeholder: Add exact implementation code/simulation details when finalized.]',
    futureHardwareScope: [
      'Computer vision or roadside IoT vehicle-density detection',
      'Adaptive AI signal timing optimization loop',
      'Emergency vehicle corridor prioritization',
    ],
    myContribution:
      'Analyzed key intersection performance metrics (density, congestion, speed, signal delay, accident rate) and structured the system model.',
    challenges: [
      'Balancing throughput optimization (average speed & signal delay) with safety indicators (accident rate).',
    ],
    learningOutcomes: [
      'Translating real-world urban mobility problems into measurable engineering metrics.',
      'Framing multi-variable systems suitable for future AI optimization.',
    ],
    architectureNodes: [
      {
        id: 'tm-1',
        label: 'Traffic Density & Speed Metrics',
        detail: 'Core academic input variables for intersection load',
        scope: 'current',
      },
      {
        id: 'tm-2',
        label: 'Congestion & Signal Delay Analysis',
        detail: 'Evaluates bottleneck severity and waiting intervals',
        scope: 'current',
      },
      {
        id: 'tm-3',
        label: 'Accident-Rate Metric Evaluation',
        detail: 'Tracks road safety indicators alongside throughput',
        scope: 'current',
      },
      {
        id: 'tm-4',
        label: 'AI Adaptive Signal Controller',
        detail: 'Proposed machine learning & CV-driven signal timing',
        scope: 'future',
      },
    ],
    videoDemoPlaceholder: '[Placeholder: Add simulation output charts, presentation slides, or demo clip]',
  },
];

export const INITIAL_CERTIFICATES: CertificateEntry[] = [
  {
    id: 'cert-cpp',
    issuer: 'C and C++ Certification',
    title: '[Placeholder: Exact C and C++ Certificate Title]',
    issueDate: '[Placeholder: Issue Date]',
    verificationUrl: '',
    imagePlaceholderLabel: 'C & C++ Certificate Scan Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'cert-adobe',
    issuer: 'Adobe',
    title: '[Placeholder: Exact Adobe Certificate Title]',
    issueDate: '[Placeholder: Issue Date]',
    verificationUrl: '',
    imagePlaceholderLabel: 'Adobe Certificate Scan Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'cert-bajaj',
    issuer: 'Bajaj',
    title: '[Placeholder: Exact Bajaj Certificate Title]',
    issueDate: '[Placeholder: Issue Date]',
    verificationUrl: '',
    imagePlaceholderLabel: 'Bajaj Certificate Scan Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'cert-nasscom',
    issuer: 'NASSCOM',
    title: '[Placeholder: Exact NASSCOM Certificate Title]',
    issueDate: '[Placeholder: Issue Date]',
    verificationUrl: '',
    imagePlaceholderLabel: 'NASSCOM Certificate Scan Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'cert-linkedin',
    issuer: 'LinkedIn Learning',
    title: '[Placeholder: Exact LinkedIn Learning Course Title]',
    issueDate: '[Placeholder: Issue Date]',
    verificationUrl: '',
    imagePlaceholderLabel: 'LinkedIn Learning Certificate Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'cert-cisco',
    issuer: 'Cisco',
    title: '[Placeholder: Exact Cisco Certificate Title]',
    issueDate: '[Placeholder: Issue Date]',
    verificationUrl: '',
    imagePlaceholderLabel: 'Cisco Certificate Scan Placeholder',
    isPlaceholder: true,
  },
];

export const INITIAL_ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'ach-cgpa',
    title: 'Academic Standing — 8.16 CGPA',
    context: 'Dr. D. Y. Patil College of Engineering and Innovation · Second-Year B.Tech Computer Engineering',
    detail: 'Maintaining a strong academic foundation in Computer Engineering with a confirmed 8.16 CGPA.',
    category: 'Academic',
  },
  {
    id: 'ach-deployments',
    title: 'Live Deployed Web Prototypes',
    context: 'Smart City Plastic Waste Simulation & Personal Adviser Bot',
    detail: 'Published two interactive web project demos on Vercel demonstrating real-world problem framing.',
    category: 'Project',
  },
  {
    id: 'ach-certs',
    title: 'Multi-Organization Skill Certifications',
    context: 'C & C++, Adobe, Bajaj, NASSCOM, LinkedIn Learning, Cisco',
    detail: 'Completed foundational training across 6 recognized industry and learning providers (exact titles editable).',
    category: 'Certification',
  },
];

export const INITIAL_JOURNEY: JourneyMilestone[] = [
  {
    id: 'j-1',
    stage: 'Stage 01',
    title: 'Programming Foundations',
    status: 'Completed Foundation',
    dateLabel: '[Placeholder: Date]',
    summary: 'Built core computational thinking and structured programming habits in Computer Engineering.',
    tags: ['Logic', 'Problem Solving'],
  },
  {
    id: 'j-2',
    stage: 'Stage 02',
    title: 'C & C++ Learning',
    status: 'In Progress',
    dateLabel: '[Placeholder: Date]',
    summary: 'Learning procedural programming in C and object-oriented concepts in C++.',
    tags: ['C', 'C++'],
  },
  {
    id: 'j-3',
    stage: 'Stage 03',
    title: 'Python Beginner Journey',
    status: 'In Progress',
    dateLabel: '[Placeholder: Date]',
    summary: 'Starting Python fundamentals as a bridge toward AI/ML scripting and experimentation.',
    tags: ['Python (Beginner)'],
  },
  {
    id: 'j-4',
    stage: 'Stage 04',
    title: 'Data Structures & Algorithms',
    status: 'Ongoing Focus',
    dateLabel: '[Placeholder: Date]',
    summary: 'Strengthening algorithmic thinking and core data structure implementation.',
    tags: ['DSA', 'Algorithms'],
  },
  {
    id: 'j-5',
    stage: 'Stage 05',
    title: 'AI / ML Fundamentals',
    status: 'Ongoing Focus',
    dateLabel: '[Placeholder: Date]',
    summary: 'Studying foundational concepts in artificial intelligence and machine learning.',
    tags: ['AI/ML Fundamentals'],
  },
  {
    id: 'j-6',
    stage: 'Stage 06',
    title: 'IoT & Software Development Projects',
    status: 'Ongoing Focus',
    dateLabel: '[Placeholder: Date]',
    summary:
      'Applying software and IoT fundamentals to Smart City Plastic Waste Management, Personal Adviser Bot, Water Pollution Alarm, and Traffic Management.',
    tags: ['IoT', 'Web Simulation', 'Academic Projects'],
  },
  {
    id: 'j-7',
    stage: 'Stage 07',
    title: 'Future AI Software Engineering Goals',
    status: 'Future Goal',
    dateLabel: 'Target Trajectory',
    summary:
      'Progress toward becoming an AI Software Engineer building reliable, intelligent, and socially useful software systems.',
    tags: ['AI Software Engineering', 'Emerging Tech'],
  },
];

export const INITIAL_CODING_PROFILES: CodingProfile[] = [
  {
    id: 'cp-github',
    platform: 'GitHub',
    url: 'https://github.com/mayurimundkar609-pixel',
    isPlaceholder: false,
    note: 'Connected to live GitHub REST API for real public repository data.',
  },
  {
    id: 'cp-leetcode',
    platform: 'LeetCode',
    url: '',
    isPlaceholder: true,
    note: '[Placeholder: Add LeetCode profile URL when created or ready to share]',
  },
  {
    id: 'cp-hackerrank',
    platform: 'HackerRank',
    url: '',
    isPlaceholder: true,
    note: '[Placeholder: Add HackerRank profile URL when ready to share]',
  },
  {
    id: 'cp-kaggle',
    platform: 'Kaggle',
    url: '',
    isPlaceholder: true,
    note: '[Placeholder: Add Kaggle profile URL when ready to share]',
  },
  {
    id: 'cp-hf',
    platform: 'Hugging Face',
    url: '',
    isPlaceholder: true,
    note: '[Placeholder: Add Hugging Face profile URL when ready to share]',
  },
];

export const INITIAL_BLOG_POSTS: BlogPostEntry[] = [
  {
    id: 'placeholder-log-1',
    title: '[Empty Build Log Placeholder — IoT & Smart City Notes]',
    category: 'IoT',
    dateLabel: '[Placeholder: Add publish date]',
    tags: ['IoT', 'ESP32', 'Smart City'],
    summary: 'Empty placeholder slot ready for documenting sensor experiments, ESP32 notes, or build reflections.',
    content:
      'This build log slot is intentionally left as an empty content placeholder. Use the "New Build Log" button above to author real engineering notes, circuit learnings, or project updates.',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-log-2',
    title: '[Empty Learning Note Placeholder — Python & AI/ML Foundations]',
    category: 'AI/ML',
    dateLabel: '[Placeholder: Add publish date]',
    tags: ['Python', 'AI/ML', 'Learning Notes'],
    summary: 'Empty placeholder slot reserved for future AI/ML fundamentals summaries and study milestones.',
    content:
      'This learning note slot is intentionally left as an empty content placeholder. Click "New Build Log" to write and save real articles locally.',
    isPlaceholder: true,
  },
];

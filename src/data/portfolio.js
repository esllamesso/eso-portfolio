/*
 * Central content file for the portfolio.
 * Source of truth: assets/cv/Eslam_Mohamed_2026_Updated.pdf
 *
 * Rules:
 * - Components only read from this file — edit content here, never in the UI.
 * - `null` / empty array = hidden in the UI (nothing is invented to fill gaps).
 * - Images: put files in assets/ and set the filename. `null` shows a neutral frame.
 */

export const profile = {
  name: 'Islam Mohamed Hassan',
  shortName: 'Islam Mohamed',
  greeting: "Hello, I'm Islam Mohamed",
  primaryRole: 'AI Engineering Team Lead', // sidebar, mobile top bar
  roles: [
    'Flutter Developer',
    'AI for Marketing',
    'Flutter Instructor',
    'Designer',
    'Video Editor',
    'Team Leader',
  ],
  summary:
    'I work at the intersection of software development, AI, digital marketing and creative content — building scalable, performance-focused mobile apps with Firebase and REST APIs, and using AI-powered workflows to create marketing videos, designs and campaign content.',
  photo: 'profile.jpeg', // assets/images/ — sidebar, mobile top bar
  heroPhoto: null, // assets/images/ — set to replace the Hero "Disciplines" panel with a photo
};

/*
 * Hero
 * name.accent is drawn in the champagne-gold accent colour.
 * services: the floating cards around the laptop. disciplines: the strip under the Hero.
 * `icon` selects an icon defined in sections/Hero.jsx.
 */
export const hero = {
  eyebrow: 'AI Engineering Team Lead · MGH',
  name: { lead: 'Islam Mohamed', accent: 'Hassan' },
  title: 'AI Engineering Team Lead',
  summary:
    'I lead AI engineering and build digital products, automation systems and business solutions across MGH Consultancy, Mindset Growth Hub and NAHJ for Consulting & Training.',
  primaryCta: { label: 'Get in Touch', href: '#contact' },
  secondaryCta: { label: 'View My Work', href: '#projects' },
  services: [
    { label: 'AI Engineering', icon: 'ai' },
    { label: 'E-commerce', icon: 'commerce' },
    { label: 'UI/UX Design', icon: 'design' },
    { label: 'Video Production', icon: 'video' },
    { label: 'Automation', icon: 'automation' },
    { label: 'AI Models', icon: 'models' },
    { label: 'Flutter Developer & Instructor', icon: 'flutter' },
  ],
  disciplinesTitle: 'My Disciplines',
  disciplines: [
    { label: 'AI Engineering Team Lead', icon: 'lead' },
    { label: 'E-commerce Development', icon: 'commerce' },
    { label: 'AI Automation Workflows', icon: 'automation' },
    { label: 'UI/UX Design', icon: 'design' },
    { label: 'AI Video Production', icon: 'video' },
    { label: 'AI Model Development', icon: 'models' },
  ],
};

// Section headings and intros (shown under each section title).
export const sections = {
  about: { title: 'About Me' },
  services: {
    title: 'What I Do',
    description: 'Development, AI-powered marketing, design and training — under one roof.',
  },
  experience: {
    title: 'Experience',
    description: 'Leading AI engineering today — built on Flutter engineering, teaching and AI-powered marketing.',
  },
  skills: {
    title: 'Skills & Expertise',
    description: 'Bars indicate relative focus across my skill set — not measured scores.',
  },
  projects: {
    title: 'Featured Projects',
    description: 'Websites, platforms and business systems from my work at MGH — followed by Flutter apps and AI-powered systems.',
    latestTitle: 'Latest Work — Websites, Stores & Business Systems',
    latestNote: 'MGH, NAHJ and Mindset projects were delivered with the MGH team while leading AI engineering — team efforts, not solo work.',
    showcaseTitle: 'Flutter & AI Applications',
    moreTitle: 'More Projects',
  },
  creative: {
    title: 'Creative Work',
    description: 'Design, video and AI-assisted marketing — the creative side of my work.',
  },
  achievements: {
    title: 'Achievements',
    description: 'Recognition for my graduation project.',
  },
  teaching: {
    title: 'Teaching & Mentoring',
    description: null,
  },
};

export const about = {
  image: 'profile.jpeg', // filename inside assets/images/
  intro:
    'I’m a Flutter Developer and AI & Digital Marketing Specialist. I build mobile applications with clean, scalable architecture, and I use AI-powered workflows to market programs and produce videos, designs and campaign content. I also train and mentor Flutter developers and collaborate closely with cross-functional teams.',
  facets: [
    {
      id: 'development',
      title: 'Software Development',
      text: 'Mobile apps built with Flutter, Firebase, Supabase, REST APIs and local databases, following scalable architecture and industry-standard practices.',
    },
    {
      id: 'creative',
      title: 'AI & Digital Marketing',
      text: 'Promoting educational and professional programs with AI-powered tools — from video concepts and scripts to prompts and creative assets.',
    },
    {
      id: 'teaching',
      title: 'Teaching & Mentoring',
      text: 'Flutter instructor at AMIT Learning and technical mentor for DEPI Rounds 3 & 4 — code reviews, architecture guidance and debugging support.',
    },
    {
      id: 'content',
      title: 'Creative Content',
      text: 'Marketing videos, promotional content and visual designs for digital campaigns, combined with UI/UX design for products.',
    },
  ],
  stats: [], // add real numbers only, e.g. { value: '3', label: '…' }
  education: {
    degree: 'Bachelor of Information Systems',
    institution: 'Higher Institute of Advanced Studies',
    location: 'Giza, Egypt',
    note: 'Expected graduation: 2024',
    coursework: [
      'Java Programming',
      'Object-Oriented Programming',
      'Database Systems',
      'Data Structures & Algorithms',
      'System Analysis',
    ],
  },
};

// Shown in the sidebar Info block.
export const personalInfo = [
  { label: 'Location', value: 'Giza, Egypt' },
  { label: 'Phone', value: '+201210204180' },
  { label: 'Email', value: 'eslammoh369@gmail.com' },
];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Intermediate' },
];

export const socials = {
  github: 'https://github.com/esllamesso',
  linkedin: 'https://www.linkedin.com/in/eslam-mohamed-9ba442297/',
  email: 'eslammoh369@gmail.com',
  phone: '+201210204180',
  whatsapp: 'https://wa.me/201210204180',
};

export const cv = {
  file: 'Eslam_Mohamed_2026_Updated.pdf', // inside assets/cv/
};

/*
 * Skills
 * `level` (0–100) only sets the bar length as a visual guide to relative focus —
 * it is not a measured score, and no percentage is displayed.
 * `label` replaces the bar caption where the CV states a level (e.g. Beginner).
 * `tags` are listed as chips inside the card.
 * `id` selects the icon: development | ai | creative | soft
 */
export const skillGroups = [
  {
    id: 'development',
    title: 'Development',
    skills: [
      { name: 'Flutter', level: 92 },
      { name: 'Dart', level: 90 },
      { name: 'Firebase', level: 84 },
      { name: 'Supabase', level: 72 },
      { name: 'REST APIs', level: 84 },
      { name: 'BLoC / Cubit', level: 82 },
      { name: 'Responsive UI', level: 84 },
      { name: 'Clean Architecture', level: 78 },
      { name: 'Java', level: 30, label: 'Beginner' },
      { name: 'Kotlin', level: 30, label: 'Beginner' },
    ],
    tags: [
      'C#',
      'HTML',
      'Android SDK',
      'Flutter SDK',
      'Custom Widgets',
      'MVC',
      'Dio',
      'Localization',
      'Google Fonts',
      'Lottie',
      'Git',
      'GitHub',
      'Flutter DevTools',
    ],
  },
  {
    id: 'ai',
    // AI in general — solutions, automation, models, video and training — with marketing as one use of it
    title: 'AI Solutions & Marketing',
    skills: [
      { name: 'AI Engineering', level: 88 },
      { name: 'AI Business Solutions', level: 86 },
      { name: 'AI Automation & Workflows', level: 86 },
      { name: 'AI Model Development & Integration', level: 80 },
      { name: 'AI Video Production', level: 84 },
      { name: 'AI Training & Mentoring', level: 84 },
      { name: 'AI for Marketing', level: 86 },
      { name: 'AI-Powered Content Creation', level: 86 },
      { name: 'Digital Marketing', level: 80 },
      { name: 'Marketing Automation', level: 72 },
    ],
    tags: [
      'Claude',
      'ChatGPT',
      'Prompt Engineering',
      'Prompt Creation',
      'AI Workflow Design',
      'AI Integration',
      'Social Media Content',
      'AI-Assisted Content Production',
    ],
  },
  {
    id: 'creative',
    title: 'Creative & Design',
    skills: [
      { name: 'UI/UX Design', level: 82 },
      { name: 'Video Creation', level: 82 },
      { name: 'Video Editing', level: 82 },
      { name: 'Graphic Design', level: 78 },
      { name: 'Marketing Design', level: 80 },
      { name: 'Creative Content', level: 82 },
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    skills: [],
    tags: [
      'Time Management & Responsibility',
      'Communication & Teamwork',
      'Pressure & Adaptability',
      'Willingness to Learn',
      'Attention to Detail',
      'Thinking & Problem Solving',
      'Fast Learning / Adaptability',
    ],
  },
];

// Short list shown in the sidebar (names must match entries in skillGroups).
export const sidebarSkills = ['AI Engineering', 'AI Automation & Workflows', 'AI Business Solutions', 'Flutter'];

// Technical tools — sidebar checklist and the "Tools" row in Skills.
export const extraSkills = ['Android Studio', 'VS Code', 'Figma', 'Canva', 'Excel', 'Postman', 'Google Workspace'];

// `id` selects the icon.
export const services = [
  {
    id: 'flutter',
    title: 'Flutter Development',
    description:
      'Building scalable and performance-focused mobile applications using Flutter, Firebase, Supabase, REST APIs and local databases.',
  },
  {
    id: 'ai-marketing',
    title: 'AI for Marketing',
    description:
      'Using AI-powered workflows and tools to support marketing campaigns, educational programs and digital products.',
  },
  {
    id: 'instructor',
    title: 'Flutter Instructor',
    description: 'Delivering Flutter training and guiding learners through real-world application development.',
  },
  {
    id: 'design',
    title: 'UI/UX & Graphic Design',
    description: 'Creating modern interfaces and visual designs for digital products and marketing campaigns.',
  },
  {
    id: 'video',
    title: 'Video Creation & Editing',
    description:
      'Creating marketing videos, promotional content, video concepts and creative assets for social media campaigns.',
  },
  {
    id: 'ai-content',
    title: 'AI Content & Marketing Workflows',
    description:
      'Creating prompts, scripts, creative concepts and AI-assisted workflows that streamline marketing production.',
  },
];

/*
 * Dates and locations are not in the CV, so they are left empty (hidden).
 * logo: filename inside assets/logos/.
 * logoFit: 'cover' (square artwork) | 'contain' (wordmark) | 'mark' (shows the icon at the start of a wordmark).
 * logoZoom: scales square artwork so the mark fills the tile.
 */
export const experience = [
  {
    // One job across three connected brands. `brands` renders the logo row (in this order)
    // before the company name, and a line with the three brand names; logos live in assets/logos/.
    company: 'MGH · Marketing Growth Hub',
    brands: [
      { name: 'MGH', logo: 'mgh-logo.png' },
      { name: 'NAHJ for Consulting & Training', logo: 'nahj-mark.png' },
      { name: 'Mindset Growth Hub', logo: 'mindset-mark.png', size: '76%' }, // square mark: scaled for optical balance
    ],
    location: null,
    current: true,
    roles: ['AI Engineering Team Lead', 'Instructor — NAHJ for Consulting & Training'],
    dates: 'Sep 2026 – Present',
    description:
      'Leading AI engineering and technical direction across three connected brands — MGH Consultancy, NAHJ for Consulting & Training and Mindset Growth Hub.',
    responsibilities: [
      'Lead AI engineering initiatives and set the technical direction across the three brands.',
      'Build AI-powered products, digital platforms and business systems, such as the MGH Sales CRM and the NAHJ Skill Atlas.',
      'Develop AI automation and workflows that connect AI capabilities with business needs.',
      'Deliver e-commerce and website projects, from the company websites to Safqqa’s new online store.',
      'Develop AI models and integrate them into products and workflows.',
      'Shape UI/UX and digital experiences across desktop and mobile.',
      'Lead AI-powered video and creative production.',
      'Coordinate projects, teams and delivery in close collaboration with cross-functional teams.',
      'Teach “AI for X” programs as a NAHJ instructor — practical use of AI tools such as Claude and ChatGPT, technical training and mentoring.',
    ],
    technologies: [
      'AI Engineering',
      'AI Automation',
      'AI Models',
      'E-commerce',
      'Web Development',
      'UI/UX',
      'AI Video Production',
      'Project Leadership',
      'AI Training',
    ],
  },
  {
    company: 'AMIT Learning',
    logo: 'amit.svg',
    logoFit: 'contain',
    location: null,
    current: false,
    roles: ['Senior Technical & Instructor Flutter'],
    dates: null,
    description: null,
    responsibilities: [
      'Built and maintained mobile applications using Flutter, Firebase, Supabase, REST APIs and local databases.',
      'Provided technical evaluation and architectural guidance for real-world software systems.',
      'Delivered Flutter training sessions.',
      'Guided students through real-world Flutter and Firebase applications.',
      'Helped students implement state management, API integration, local storage, Firebase, responsive UI and clean architecture.',
      'Debugged complex issues and optimized application performance and UX.',
      'Worked with production-ready Flutter applications.',
    ],
    technologies: ['Flutter', 'Firebase', 'Supabase', 'REST APIs', 'Local Databases'],
  },
  {
    // Same company, separate card for the DEPI mentoring role
    company: 'AMIT Learning',
    logo: 'amit.svg',
    logoFit: 'contain',
    location: null,
    current: false,
    roles: ['Technical Mentor — DEPI Rounds 3 & 4'],
    dates: null,
    description: null,
    responsibilities: [
      'Mentored Flutter students during DEPI Rounds 3 & 4.',
      'Reviewed student assignments and codebases.',
      'Identified architectural and technical issues.',
      'Provided feedback on code quality, architecture, maintainability and performance.',
    ],
    technologies: ['Flutter', 'Code Review', 'Mentoring'],
  },
  {
    company: 'Freelance',
    logo: 'freelancer.svg',
    logoFit: 'mark', // wordmark file: frame its leading icon
    location: null,
    current: false,
    roles: ['Flutter Developer'],
    dates: null,
    description: null,
    responsibilities: [
      'Built and delivered production-ready mobile applications from client and student requirements.',
    ],
    technologies: ['Flutter'],
  },
];

/*
 * Projects
 * category: badge on the image. context: small label in the meta row.
 * tags: chips. image: filename inside assets/projects/ — projects with an image appear in the
 * showcase grid; projects without one appear as compact cards under "More Projects".
 * links: only real URLs (none are listed in the CV yet).
 * highlight: true = large card. layout: 'wide' = full-width card for landscape screenshots.
 * featured: false = not shown.
 */
export const projects = [
  /*
   * Latest work at MGH (source: "Beyond the First Quarter" review, Q1 at MGH).
   * group: 'latest' = shown first, as landscape website cards. Screenshots are taken from that review.
   */
  {
    title: 'MGH Website',
    group: 'latest',
    category: 'Corporate Website',
    context: 'MGH',
    year: '2026',
    role: 'Built with the MGH team',
    description:
      'The corporate website of MGH · Marketing Growth Hub, presenting its digital solutions — technology, AI, engineering and business systems.',
    tags: ['Web Development', 'Corporate Website', 'Digital Solutions', 'UI/UX'],
    image: 'mgh-website.webp',
    links: { live: 'https://mgh-ae.com', liveLabel: 'Visit Website' },
  },
  {
    title: 'MGH Studio Website',
    group: 'latest',
    category: 'Creative Studio',
    context: 'MGH Studio',
    year: '2026',
    role: 'Built with the MGH team',
    description: 'A creative studio and digital portfolio website for MGH Studio’s creative production work.',
    tags: ['Web Development', 'Digital Portfolio', 'Creative Production', 'Arabic & English'],
    image: 'mgh-studio.webp',
    links: { live: 'https://studio.mgh-ae.com', liveLabel: 'Visit Website' },
  },
  {
    title: 'NAHJ Qatar Website',
    group: 'latest',
    category: 'Consulting & Training',
    context: 'NAHJ',
    year: '2026',
    role: 'Built with the MGH team',
    description:
      'A digital training ecosystem for NAHJ for Consulting & Training in Qatar — leadership programmes, institutional development and AI, on desktop and mobile.',
    tags: ['Web Development', 'Training Platform', 'Arabic & English', 'Desktop & Mobile'],
    image: 'nahj-qatar.webp',
    links: { live: 'https://nahjqatar.com', liveLabel: 'Visit Website' },
  },
  {
    title: 'Mindset Growth Hub Website',
    group: 'latest',
    category: 'Learning Platform',
    context: 'Mindset Growth Hub',
    year: '2026',
    role: 'Built with the MGH team',
    description:
      'A digital learning and training platform with practical courses in sales, business, finance, HR, education and AI.',
    tags: ['Web Development', 'Online Courses', 'Arabic & English', 'Desktop & Mobile'],
    image: 'mindset-growth-hub.webp',
    links: { live: 'https://mgrowthhub.com', liveLabel: 'Visit Website' },
  },
  {
    title: 'NAHJ Skill Atlas',
    group: 'latest',
    category: 'AI Knowledge Library',
    context: 'NAHJ',
    year: '2026',
    role: 'Built with the MGH team',
    description:
      'An AI skills and knowledge library — curated skills, ready-made prompts and practical add-ons for getting work done.',
    tags: ['AI Skills', 'Ready-made Prompts', 'Add-ons & Tools', 'Knowledge Library'],
    image: 'nahj-skill-atlas.webp',
    links: { live: 'https://nahjqatar.com/skillatlas', liveLabel: 'Visit Skill Atlas' },
  },
  {
    title: 'MGH Sales CRM',
    group: 'latest',
    category: 'Business System',
    context: 'MGH',
    year: '2026',
    role: 'Built with the MGH team',
    description:
      'A sales CRM that turns sales operations into one system — sales management, lead tracking, sales-team follow-up, centralized operations and business visibility.',
    tags: ['Sales Management', 'Lead Tracking', 'Team Follow-up', 'Business Visibility'],
    image: 'mgh-sales-crm.webp', // real interface, figures redacted
    links: {}, // internal system — no public link
  },
  {
    title: 'Safqqa',
    group: 'latest',
    category: 'E-commerce',
    context: 'Safqqa',
    year: '2026',
    role: 'Worked on the new website',
    description:
      'Safqqa’s new e-commerce website — English and Arabic, category browsing, light and dark mode, on desktop and mobile.',
    tags: ['E-commerce', 'Shopify', 'English & Arabic', 'Light & Dark Mode'],
    image: 'safqqa.webp',
    links: { live: 'https://safqqa.myshopify.com', liveLabel: 'Visit Store' },
  },
  {
    title: 'FAJR',
    group: 'latest',
    category: 'E-commerce',
    context: 'FAJR',
    year: '2026',
    description:
      'An Arabic e-commerce store for hoodies and t-shirts — collections and filters, print-your-own-design orders and WhatsApp ordering, on desktop and mobile.',
    tags: ['E-commerce', 'Arabic (RTL)', 'Custom Print Orders', 'Responsive'],
    image: 'fajr.webp',
    links: { live: 'https://fagr.shop/', liveLabel: 'Visit Store' },
  },
  {
    title: 'Mc Organic',
    group: 'latest',
    category: 'E-commerce',
    context: 'Mc Organic',
    year: '2026',
    description:
      'An e-commerce store for Egyptian-made hair and skin care — product bundles, category filters, English and Arabic, light and dark mode and cash on delivery.',
    tags: ['E-commerce', 'English & Arabic', 'Light & Dark Mode', 'Product Bundles'],
    image: 'mc-organic.webp',
    links: {}, // no public link
  },

  // Showcase projects with real screenshots (assets/projects/). No public links.
  {
    title: "IS' Feeds",
    category: 'Flutter',
    highlight: true,
    description:
      'A modern social feed application built with Flutter, focused on sharing content, discovering posts, and connecting users through an interactive social experience.',
    tags: ['Flutter', 'Dart', 'Social Feed', 'Content Sharing'],
    image: 'is-feed.png',
    links: {},
  },
  {
    title: 'DocDoc',
    category: 'Flutter',
    description:
      'A healthcare and doctor appointment application that helps users discover medical specialties, find doctors, book appointments, and manage their healthcare experience.',
    tags: ['Flutter', 'Dart', 'Doctor Search', 'Appointment Booking'],
    image: 'docdoc.png',
    links: {},
  },
  {
    title: 'Travella',
    category: 'Flutter',
    description:
      'A travel discovery application designed to help users explore destinations, discover places, find hotels and experiences, and save favorite locations.',
    tags: ['Flutter', 'Dart', 'Destinations', 'Favorites'],
    image: 'travella.png',
    links: {},
  },
  {
    title: 'Streaming App',
    category: 'Flutter',
    description:
      'A modern movie and TV streaming interface built with Flutter, featuring content discovery, recommendations, watchlists, popular titles, and detailed media browsing.',
    tags: ['Flutter', 'Dart', 'Content Discovery', 'Watchlists'],
    image: 'streaming-app.png',
    links: {},
  },
  {
    title: 'Harry Potter Library',
    category: 'Flutter',
    description:
      'A themed digital library application for exploring the Harry Potter book collection, with book details, search, favorites, and an interactive browsing experience.',
    tags: ['Flutter', 'Dart', 'Search', 'Favorites'],
    image: 'harry-potter-library.png',
    links: {},
  },

  {
    title: 'NAHJ AI Assistant',
    category: 'AI / AI Assistant',
    layout: 'wide', // landscape screenshot: full-width card, image shown uncropped
    description:
      'An AI-powered virtual assistant inspired by modern assistants like Siri. It is designed to understand natural-language requests, process them using AI, and provide intelligent, conversational responses through a simple and intuitive assistant experience.',
    tags: ['AI', 'AI Assistant', 'Virtual Assistant', 'Natural Language', 'Conversational AI', 'NAHJ'],
    image: 'nahj-ai-assistant.png',
    links: {},
  },

  // CV projects without screenshots — shown as compact cards under "More Projects".
  {
    title: 'Hospital Complaints Management System',
    category: 'Flutter · AI',
    context: 'DEPI Project',
    description:
      'A complaints platform for hospitals with secure multi-role authentication, anonymous reporting, an AI chatbot and real-time tracking.',
    tags: ['Multi-role Authentication', 'Anonymous Reporting', 'AI Chatbot', 'Real-time Tracking'],
    image: null,
    links: {},
  },
  {
    title: 'Ministry of Interior Digital Reporting System',
    category: 'Flutter · AI',
    context: 'DEPI Project',
    description:
      'A digital reporting system with anonymous reports, geolocation, multimedia uploads, voice-to-text and AI-based categorization.',
    tags: ['Anonymous Reporting', 'Geolocation', 'Multimedia Uploads', 'Voice-to-Text', 'AI Categorization'],
    image: null,
    links: {},
  },
  {
    title: 'Smart Legal Assistant',
    category: 'Flutter · AI',
    context: 'DEPI Project',
    description: 'An AI legal chatbot with document OCR, NLP analysis and legal risk classification.',
    tags: ['AI Legal Chatbot', 'Document OCR', 'NLP Analysis', 'Risk Classification'],
    image: null,
    links: {},
  },
  {
    title: 'Sohba',
    category: 'Flutter',
    description:
      'A food ordering platform connecting users with home-based food providers, with scalable backend integration using Firebase and Supabase.',
    tags: ['Authentication', 'Restaurant Management', 'Menu Browsing', 'Order Tracking', 'Firebase', 'Supabase'],
    image: null,
    links: {},
  },
  {
    title: 'E-Mazon',
    category: 'Flutter E-Commerce',
    description:
      'An Amazon-style e-commerce app built with Flutter, featuring a clean UI, fast performance and a scalable code structure.',
    tags: ['E-Commerce', 'Clean UI', 'Fast Performance', 'Scalable Structure'],
    image: null,
    links: {},
  },
  {
    title: 'Doctor Appointment',
    category: 'Flutter · REST API',
    featured: false, // likely the same app as DocDoc — confirm before showing both
    description:
      'A Flutter app connected to RESTful APIs for searching doctors, booking appointments, choosing payment methods and viewing detailed summaries.',
    tags: ['Doctor Search', 'Appointment Booking', 'Payment Methods', 'Appointment Summaries', 'RESTful APIs'],
    image: null,
    links: {},
  },
  {
    title: 'Notaty',
    category: 'Flutter · SQLite',
    description:
      'A modern note-taking app with note creation, editing, deletion, local storage and optimized performance across Android devices.',
    tags: ['Note Creation', 'Editing & Deletion', 'Local Storage', 'SQLite', 'Android Performance'],
    image: null,
    links: {},
  },

  // More projects from the CV — set featured: true to show any of them.
  // TMDB Movies App and Harry Potter Books App may be the same apps as the
  // Streaming App and Harry Potter Library screenshots above.
  {
    title: 'TMDB Movies App',
    category: 'Flutter',
    featured: false,
    description: 'A Netflix-style movie app with movie listings, search and detailed pages using REST APIs.',
    tags: ['REST APIs', 'Search', 'Movie Details'],
    image: null,
    links: {},
  },
  {
    title: 'News App',
    category: 'Flutter',
    featured: false,
    description: 'Browse the latest news from multiple categories, using REST APIs and a clean UI design.',
    tags: ['REST APIs', 'Categories', 'Clean UI'],
    image: null,
    links: {},
  },
  {
    title: 'Harry Potter Books App',
    category: 'Flutter',
    featured: false,
    description: 'A themed app for Harry Potter books with clean UI, smooth navigation and an engaging experience.',
    tags: ['Clean UI', 'Navigation'],
    image: null,
    links: {},
  },
  {
    title: 'E-Commerce Coffee App',
    category: 'Flutter',
    featured: false,
    description: 'An app for ordering and delivering coffee, with real-time product updates, cart and checkout.',
    tags: ['Real-time Updates', 'Cart & Checkout'],
    image: null,
    links: {},
  },
  {
    title: 'Figma Books App Design',
    category: 'UI/UX',
    featured: false,
    description: 'A Figma UI design for a book borrowing app with a modern layout, smooth user flow and strong usability focus.',
    tags: ['Figma', 'UI/UX'],
    image: null,
    links: {},
  },
  {
    title: 'Library Borrowing App',
    category: 'Java',
    featured: false,
    description:
      'An educational app to manage book borrowing at the institute, with authentication, dynamic book display and return reminders using Firebase Firestore and Storage.',
    tags: ['Java', 'Firebase Firestore', 'Storage'],
    image: null,
    links: {},
  },
];

/*
 * Creative work
 * areas: the creative areas documented in the CV (shown while there is no media).
 * items: real media only — { title, meta, type: 'image' | 'video', file } with the file in
 *        assets/images/ or assets/videos/. Once any category has items, the tabbed gallery
 *        replaces the areas overview.
 */
export const creativeWork = [
  {
    id: 'design',
    label: 'Design',
    areas: ['Visual Designs', 'Social Media Creative Assets', 'UI/UX Design', 'Graphic Design'],
    items: [],
  },
  {
    id: 'video',
    label: 'Video',
    areas: ['Marketing Videos', 'Promotional Content', 'Video Concepts & Scripts'],
    items: [],
  },
  {
    id: 'ai-marketing',
    label: 'AI Marketing',
    areas: ['AI-Assisted Content', 'AI Marketing Workflows', 'Prompt-Based Creative Production'],
    items: [],
  },
];

/*
 * Video carousel under the creative areas. Files live in assets/videos/ (540×960 MP4 + WebP poster),
 * picked from the NAHJ commercials and reels.
 */
export const videoShowcase = {
  title: 'Video Work — NAHJ',
  note: 'AI-powered commercials and course reels produced for NAHJ.',
  items: [
    { title: 'NAHJ LMS', meta: 'Learning platform commercial', file: 'nahj-lms.mp4', poster: 'nahj-lms.webp' },
    { title: 'NAHJ Software Development', meta: 'Service commercial', file: 'nahj-software-dev.mp4', poster: 'nahj-software-dev.webp' },
    { title: 'Motion Graphics Reel', meta: 'Motion & 3D', file: 'nahj-motion-reel.mp4', poster: 'nahj-motion-reel.webp' },
    { title: 'Claude for Business', meta: 'Course promo', file: 'nahj-claude-business.mp4', poster: 'nahj-claude-business.webp' },
    { title: 'AI for Marketing', meta: 'Course promo', file: 'nahj-ai-marketing.mp4', poster: 'nahj-ai-marketing.webp' },
    { title: 'AI Connectors', meta: 'Claude connectors explainer', file: 'nahj-ai-connectors.mp4', poster: 'nahj-ai-connectors.webp' },
    { title: 'AI for Teachers', meta: 'Course promo', file: 'nahj-ai-teachers.mp4', poster: 'nahj-ai-teachers.webp' },
    { title: 'Advanced Claude', meta: 'Claude vs the old way', file: 'nahj-claude-vs-old-way.mp4', poster: 'nahj-claude-vs-old-way.webp' },
    { title: 'AI for HR', meta: 'Course promo', file: 'nahj-ai-hr.mp4', poster: 'nahj-ai-hr.webp' },
    { title: 'AI for CEOs', meta: 'Course promo', file: 'nahj-ai-ceos.mp4', poster: 'nahj-ai-ceos.webp' },
    { title: 'AI for Sales', meta: 'Course promo', file: 'nahj-ai-sales.mp4', poster: 'nahj-ai-sales.webp' },
    { title: 'AI for Kids', meta: 'Course promo', file: 'nahj-ai-kids.mp4', poster: 'nahj-ai-kids.webp' },
  ],
};

export const achievements = [
  {
    title: '3rd Place Winner',
    issuer: 'Ministry-Level Mobile App Competition',
    year: null,
    description: 'Graduation project.',
  },
  {
    title: 'Best Idea Award',
    issuer: 'Nationwide Mobile Application Competition',
    year: null,
    description: 'Graduation project.',
  },
];

export const teaching = {
  intro:
    'As a Flutter Instructor at AMIT Learning and a Technical Mentor for DEPI Rounds 3 & 4, I deliver training sessions, review students’ code and guide them through building real-world applications with Flutter and Firebase.',
  // Values taken directly from the CV.
  highlights: [
    { value: '3', label: 'Real-world systems given architectural guidance' },
    { value: 'DEPI', label: 'Rounds 3 & 4 technical mentor' },
  ],
  focusAreas: [
    {
      id: 'training',
      title: 'Flutter training',
      text: 'Training sessions that guide students through real-world applications with Flutter and Firebase.',
    },
    {
      id: 'mentoring',
      title: 'Technical mentoring — DEPI Rounds 3 & 4',
      text: 'Supporting Flutter students and resolving complex technical challenges.',
    },
    {
      id: 'code-review',
      title: 'Code reviews',
      text: 'Detailed feedback on code quality, maintainability and Flutter best practices.',
    },
    {
      id: 'architecture',
      title: 'Architecture guidance',
      text: 'Identifying architectural issues and steering projects toward clean architecture.',
    },
    {
      id: 'debugging',
      title: 'Debugging support',
      text: 'Working with learners to debug complex issues across multiple Flutter projects.',
    },
    {
      id: 'performance',
      title: 'Performance optimization',
      text: 'Improving application performance and user experience.',
    },
    {
      id: 'practices',
      title: 'Modern Flutter practices',
      text: 'State management, API integration, local storage, Firebase, responsive UI and clean architecture.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  headline: "Let's build something together.",
  text: 'For Flutter development, AI-powered marketing or Flutter training — reach out by email or phone.',
  location: 'Giza, Egypt',
};

export const footer = {
  tagline: 'AI Engineering Team Lead',
};

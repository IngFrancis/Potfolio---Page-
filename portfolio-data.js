// Francis Yeboah Adom — content data

window.NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: 'https://github.com/IngFrancis', external: true },
  { label: 'Resume', href: 'assets/resume/francis-adom-resume.pdf', external: true, cta: true },
];

// Tech icons via simpleicons CDN. slug=null → render as monogram fallback.
window.FEATURED_SKILLS = [
  { name: 'Python',     slug: 'python',     blurb: 'ML · Data · Backend' },
  { name: 'C++ / C',    slug: 'cplusplus',  blurb: 'Systems · HPC' },
  { name: 'Kubernetes', slug: 'kubernetes', blurb: 'Orchestration' },
  { name: 'Docker',     slug: 'docker',     blurb: 'Containers' },
  { name: 'AWS',        slug: 'amazonaws', blurb: 'Cloud · Infra' },
];

window.SECONDARY_SKILLS = [
  { name: 'Java',         slug: 'openjdk' },
  { name: 'JavaScript',   slug: 'javascript' },
  { name: 'SQL',          slug: 'postgresql' },
  { name: 'React',        slug: 'react' },
  { name: 'Node.js',      slug: 'nodedotjs' },
  { name: 'Flask',        slug: 'flask' },
  { name: 'FastAPI',      slug: 'fastapi' },
  { name: 'Git',          slug: 'git' },
  { name: 'GitHub',       slug: 'github' },
  { name: 'Linux',        slug: 'linux' },
  { name: 'Bash',         slug: 'gnubash' },
  { name: 'Google Cloud', slug: 'googlecloud' },
  { name: 'PostgreSQL',   slug: 'postgresql' },
  { name: 'Pandas',       slug: 'pandas' },
  { name: 'NumPy',        slug: 'numpy' },
  { name: 'Matplotlib',   slug: null },
  { name: 'Scikit-learn', slug: 'scikitlearn' },
  { name: 'TensorFlow',   slug: 'tensorflow' },
  { name: 'PyTorch',      slug: 'pytorch' },
  { name: 'Streamlit',    slug: 'streamlit' },
];

window.PROJECTS = [
  {
    id: 'packetvision',
    title: 'PacketVision',
    image: 'assets/projects/packetvision.png',
    tags: ['Python','PostgreSQL','Streamlit','NumPy'],
    description:
      'Network packet analysis and anomaly detection platform that parses raw packet data, detects suspicious traffic patterns, and visualizes security insights through an interactive dashboard.',
    links: [
      { label: 'GitHub', href: '#', kind: 'github' },
      { label: 'Live',   href: '#', kind: 'live' },
    ],
    accent: '#00ff99',
  },
  {
    id: 'gpu-scheduler',
    title: 'AI-Driven GPU Scheduling Simulator',
    image: 'assets/projects/gpu-scheduler.png',
    tags: ['FastAPI','Next.js','Python','ML Infrastructure'],
    description:
      'Simulator for multi-tenant machine learning clusters that explores fairness, resource utilization, and intelligent GPU scheduling strategies across competing workloads.',
    links: [
      { label: 'GitHub', href: '#', kind: 'github' },
      { label: 'Live',   href: '#', kind: 'live' },
    ],
    accent: '#7afcff',
  },
  {
    id: 'vision-loss',
    title: 'Vision Loss Prediction Research',
    image: 'assets/projects/vision-loss-research.png',
    tags: ['Python','Random Forest','Pandas','HPC','TACC'],
    description:
      'AI/ML research using large-scale health survey data and high-performance computing resources to predict early-stage vision loss and identify influential health risk factors.',
    links: [
      { label: 'Research', href: '#', kind: 'paper' },
      { label: 'GitHub',   href: '#', kind: 'github' },
    ],
    accent: '#ffb547',
  },
  {
    id: 'food-rescue',
    title: 'Food Rescue Optimization',
    image: 'assets/projects/food-rescue.png',
    tags: ['Python','Forecasting','Optimization','JPMorgan'],
    description:
      'Hackathon project using forecasting and optimization models to improve food rescue logistics, reduce waste, and support better allocation of community resources.',
    links: [
      { label: 'GitHub', href: '#', kind: 'github' },
      { label: 'Demo',   href: '#', kind: 'live' },
    ],
    accent: '#c79bff',
  },
  {
    id: 'music-rec',
    title: 'Explainable Music Recommendation System',
    image: 'assets/projects/music-recommender.png',
    tags: ['Python','AI','Explainability','Data'],
    description:
      'Content-based recommendation system that suggests songs based on user preferences and explains each recommendation using interpretable feature-based reasoning.',
    links: [
      { label: 'GitHub', href: 'https://github.com/IngFrancis/explainable-music-ai-system', kind: 'github' },
      { label: 'Demo',   href: '#', kind: 'live' },
    ],
    accent: '#ff7ab6',
  },
  {
    id: 'library-cpp',
    title: 'School Library Management System',
    image: 'assets/projects/library-system.png',
    tags: ['C++','OOP','Data Structures'],
    description:
      'Object-oriented C++ library management system designed to manage books, users, borrowing records, and inventory operations with clean modular structure.',
    links: [
      { label: 'GitHub', href: '#', kind: 'github' },
    ],
    accent: '#7eff9b',
  },
];

window.EXPERIENCES = [
  {
    role: 'Incoming Research Intern',
    org: 'Fermilab',
    date: 'Summer 2026',
    location: 'Batavia, IL',
    status: 'upcoming',
    description:
      'Preparing to work on AI-assisted scientific computing and high-energy physics analysis workflows.',
  },
  {
    role: 'AI/ML Researcher',
    org: 'Texas Advanced Computing Center',
    date: 'Sep 2025 — Present',
    location: 'Remote / Austin, TX',
    status: 'active',
    description:
      'Developing machine learning models using large-scale health survey data and high-performance computing resources to support early-stage vision loss prediction.',
  },
  {
    role: 'Software Engineering Intern',
    org: 'National AI Tech Campus',
    date: 'Feb 2025 — Apr 2025',
    description:
      'Worked on AI data extraction, automation, and pipeline development for applied software systems.',
  },
  {
    role: 'Research Lead',
    org: 'UR2PhD AI/ML Project',
    date: '2025',
    description:
      'Leading research around AI-driven GPU scheduling and resource optimization for multi-tenant machine learning clusters.',
  },
  {
    role: 'Data & Partnerships Lead',
    org: 'HackerRank Campus Crew',
    date: '2024 — Present',
    description:
      'Building student engagement, partnerships, and technical learning opportunities at Livingstone College.',
  },
  {
    role: 'Chapter President',
    org: 'NSBE · Livingstone College',
    date: '2024 — Present',
    description:
      'Leading a chapter of 40+ members and creating opportunities for students in engineering, technology, and professional development.',
  },
];

window.INQUIRY_TYPES = [
  'General Collaboration',
  'Research Opportunity',
  'Internship / Recruiting',
  'Speaking / Campus Partnership',
];

window.FOOTER_META = [
  'United States',
  'AI Research',
  'Software Engineering',
  'Scientific Computing',
  'HPC Infrastructure',
];

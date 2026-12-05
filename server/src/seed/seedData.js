import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Education } from '../models/Education.js';
import { Certificate } from '../models/Certificate.js';
import { Achievement } from '../models/Achievement.js';
import { Admin } from '../models/Admin.js';
import { SiteConfig } from '../models/SiteConfig.js';

export const initialProjects = [
  {
    title: 'SyncBoard',
    slug: 'syncboard',
    subtitle: 'Real-Time Team Collaboration & Project Management Platform',
    tagline: 'Collaborative workspaces and drag-and-drop Kanban boards synced in real time.',
    period: 'Aug 2026 – Sept 2026',
    category: 'Real-time',
    role: 'Full-Stack Developer',
    status: 'Completed',
    description:
      'Full-stack project management platform with collaborative workspaces, interactive Kanban boards, and real-time task synchronization built on the MERN stack.',
    problem:
      'Distributed teams often struggle with stale task boards and delayed status updates when multiple members edit cards concurrently.',
    solution:
      'Built a MERN-stack workspace with Socket.IO event broadcasting and JWT + RBAC authentication so every drag-and-drop update, comment, and checklist change syncs immediately.',
    highlights: [
      'Full-stack project management platform with collaborative workspaces, Kanban boards and task management using the MERN stack.',
      'JWT authentication, bcrypt password hashing, and role-based access control (RBAC) for secure workspace management.',
      'Socket.IO for real-time collaboration and instant sync of task updates.',
      'Interactive Kanban boards with @dnd-kit: drag-and-drop, task assignments, comments, checklists, priorities, tags, and deadline tracking.',
    ],
    features: [
      'Multi-workspace project organization with role-based access control (RBAC)',
      'Secure authentication using JWT tokens and bcrypt password hashing',
      'Instant task state synchronization across connected clients via Socket.IO',
      'Accessible drag-and-drop Kanban columns and cards powered by @dnd-kit',
      'Task assignments, threaded comments, and interactive checklists',
      'Priority levels, custom tags, and deadline tracking per task',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT',
      'Tailwind CSS',
    ],
    groupedTechStack: {
      frontend: ['React.js', 'Tailwind CSS', '@dnd-kit'],
      backend: ['Node.js', 'Express.js', 'Socket.IO', 'JWT', 'bcrypt'],
      database: ['MongoDB'],
      services: ['WebSockets (Real-Time Sync)'],
    },
    architectureFlow: [
      'React Client (@dnd-kit UI)',
      'Express REST API + JWT/RBAC Middleware',
      'Socket.IO Real-Time Room Broadcast',
      'MongoDB Workspace & Task Store',
    ],
    howItWorks: [
      { title: 'Authenticate', description: 'Users sign in via JWT + bcrypt and join authorized workspaces.' },
      { title: 'Organize Boards', description: 'Create boards, columns, and tasks with priorities, tags, and deadlines.' },
      { title: 'Drag & Collaborate', description: 'Move cards via @dnd-kit, add comments, and check off subtasks.' },
      { title: 'Instant Sync', description: 'Socket.IO broadcasts board mutations to all active workspace members.' },
    ],
    techDecisions: [
      'Used @dnd-kit instead of legacy drag libraries for modular, keyboard-accessible Kanban interactions.',
      'Paired REST endpoints with Socket.IO rooms so initial state loads reliably and live deltas broadcast cleanly.',
      'Enforced RBAC at the API middleware layer alongside JWT verification.',
    ],
    challenges: [
      'Preventing UI flicker during concurrent drag-and-drop updates by reconciling optimistic state with Socket.IO events.',
      'Structuring MongoDB schemas for nested checklists, comments, and workspace role permissions.',
    ],
    githubUrl: 'https://github.com/julie249/SyncBoard',
    liveUrl: '',
    imageUrl: '/projects/syncboard/cover.svg',
    gallery: [
      {
        url: '/projects/syncboard/cover.svg',
        caption: 'Illustrative Kanban workspace & real-time sync concept',
        type: 'Illustration',
        alt: 'SyncBoard illustrative Kanban collaboration preview',
      },
      {
        url: '/projects/syncboard/screen-1.svg',
        caption: 'Illustrative task details, checklists & RBAC roles view',
        type: 'Illustration',
        alt: 'SyncBoard task checklist and role management illustration',
      },
      {
        url: '/projects/syncboard/screen-2.svg',
        caption: 'Illustrative Socket.IO event flow & workspace activity',
        type: 'Illustration',
        alt: 'SyncBoard real-time event sync illustration',
      },
      {
        url: 'https://opengraph.githubassets.com/1/julie249/SyncBoard',
        caption: 'GitHub repository social preview',
        type: 'Mockup',
        alt: 'SyncBoard GitHub repository preview',
      },
    ],
    order: 1,
  },
  {
    title: 'Trip-Pulse',
    slug: 'trip-pulse',
    subtitle: 'Smart Travel Itinerary Generator',
    tagline: 'AI-tailored day-wise travel itineraries built around your budget and preferences.',
    period: 'Mar 2026 – May 2026',
    category: 'AI-powered',
    role: 'Full-Stack Developer',
    status: 'Live',
    description:
      'Generates personalized day-wise travel plans from destination, budget, duration, and traveller preferences using AI recommendations and persistent storage.',
    problem:
      'Planning multi-day trips requires balancing destination highlights, daily pacing, and budget constraints across scattered sources.',
    solution:
      'Created a full-stack planner where Node.js/Express REST APIs query the Grok API with structured trip parameters and store saved day-wise itineraries in MongoDB.',
    highlights: [
      'Generates personalized day-wise travel plans from destination, budget, duration and traveller preferences.',
      'Integrated Grok API for context-aware recommendations, activities and estimated expenses.',
      'RESTful APIs with Node.js and Express.js to process trip requests and manage AI-generated itineraries.',
      'Responsive React.js frontend and MongoDB storage so users can save and revisit itineraries.',
    ],
    features: [
      'Dynamic trip builder accepting destination, budget, duration, and traveller preferences',
      'Grok API integration for structured day-by-day activity recommendations',
      'Estimated expense breakdown tailored to the selected budget tier',
      'RESTful Node.js & Express.js backend for itinerary generation and retrieval',
      'MongoDB persistence so users can save and revisit generated plans',
      'Responsive React.js + Tailwind CSS layout for desktop and mobile planning',
    ],
    techStack: [
      'React.js',
      'Tailwind CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Grok API',
    ],
    groupedTechStack: {
      frontend: ['React.js', 'Tailwind CSS', 'JavaScript'],
      backend: ['Node.js', 'Express.js', 'REST APIs'],
      database: ['MongoDB'],
      services: ['Grok API'],
    },
    architectureFlow: [
      'React Trip Input Form',
      'Express.js REST API Controller',
      'Grok API Prompt & Response Parser',
      'MongoDB Saved Itineraries Collection',
    ],
    howItWorks: [
      { title: 'Set Preferences', description: 'Enter destination, trip duration, budget, and travel style.' },
      { title: 'AI Generation', description: 'Express API sends structured prompts to the Grok API.' },
      { title: 'Review Schedule', description: 'Browse day-wise activities and estimated expenses.' },
      { title: 'Save & Revisit', description: 'Persist itineraries in MongoDB for future access.' },
    ],
    techDecisions: [
      'Routed Grok API calls through the Express backend to keep API keys secure and normalize responses.',
      'Stored generated itineraries in MongoDB so users can revisit plans without re-querying the AI.',
    ],
    challenges: [
      'Shaping AI prompts to consistently return structured day-wise itineraries and expense estimates.',
      'Designing a clean responsive layout for multi-day schedule cards on mobile viewports.',
    ],
    githubUrl: 'https://github.com/julie249/TripPulse',
    liveUrl: 'https://trippulse-frontend.onrender.com/',
    imageUrl: '/projects/trip-pulse/cover.svg',
    gallery: [
      {
        url: '/projects/trip-pulse/cover.svg',
        caption: 'Illustrative smart itinerary & destination planner preview',
        type: 'Illustration',
        alt: 'Trip-Pulse illustrative travel itinerary preview',
      },
      {
        url: '/projects/trip-pulse/screen-1.svg',
        caption: 'Illustrative day-wise schedule & budget estimator',
        type: 'Illustration',
        alt: 'Trip-Pulse budget and schedule illustration',
      },
      {
        url: '/projects/trip-pulse/screen-2.svg',
        caption: 'Illustrative saved trips & mobile itinerary card',
        type: 'Illustration',
        alt: 'Trip-Pulse saved trips illustration',
      },
      {
        url: 'https://opengraph.githubassets.com/1/julie249/TripPulse',
        caption: 'GitHub repository social preview',
        type: 'Mockup',
        alt: 'Trip-Pulse GitHub repository preview',
      },
    ],
    order: 2,
  },
  {
    title: 'Disaster Mate',
    slug: 'disaster-mate',
    subtitle: 'Disaster Preparedness Platform',
    tagline: 'Emergency guidance, live weather updates, and a Gemini-powered AI assistant.',
    period: 'Oct 2025 – Dec 2025',
    category: 'Full-stack',
    role: 'Full-Stack Developer',
    status: 'Live',
    description:
      'Full-stack disaster preparedness platform providing emergency information, live weather updates, and an AI-powered chatbot for emergency guidance.',
    problem:
      'During severe weather or emergencies, people need quick access to localized weather alerts and actionable safety guidance in one place.',
    solution:
      'Built a MERN platform combining Weather API updates, emergency resources, and a Gemini API chatbot for real-time preparedness queries.',
    highlights: [
      'Full-stack platform with emergency information, weather updates and disaster-related assistance.',
      'Gemini API powered AI chatbot for disaster queries and emergency guidance.',
      'Weather API integration and RESTful backend services with Node.js and Express.js.',
      'Responsive React.js + Tailwind CSS interface with MongoDB for data management.',
    ],
    features: [
      'Gemini API powered AI chatbot for instant disaster and safety guidance',
      'Live Weather API integration for location-based weather conditions',
      'Structured emergency preparedness information and assistance resources',
      'RESTful backend services built with Node.js and Express.js',
      'MongoDB database for managing platform data',
      'Responsive React.js + Tailwind CSS interface for rapid mobile access',
    ],
    techStack: ['React.js', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    groupedTechStack: {
      frontend: ['React.js', 'Tailwind CSS', 'JavaScript'],
      backend: ['Node.js', 'Express.js', 'REST APIs'],
      database: ['MongoDB'],
      services: ['Gemini API', 'Weather API'],
    },
    architectureFlow: [
      'React Emergency UI & Chat',
      'Express.js REST Services',
      'Gemini API + Weather API',
      'MongoDB Data Management',
    ],
    howItWorks: [
      { title: 'Check Conditions', description: 'View live weather updates fetched via the Weather API.' },
      { title: 'Ask Gemini Assistant', description: 'Query the AI chatbot for immediate disaster preparedness steps.' },
      { title: 'Access Resources', description: 'Browse curated emergency information and checklists.' },
    ],
    techDecisions: [
      'Separated weather and AI chatbot endpoints in Express.js for clean error handling and API key protection.',
      'Used Tailwind CSS utility layout for high-contrast readability under urgent mobile use.',
    ],
    challenges: [
      'Handling external Weather and Gemini API latency gracefully with clear loading and fallback states.',
      'Organizing emergency preparedness information so critical guidance is reachable in minimal clicks.',
    ],
    githubUrl: 'https://github.com/julie249/DisasterMate',
    liveUrl: 'https://disastermate.vercel.app/',
    imageUrl: '/projects/disaster-mate/cover.svg',
    gallery: [
      {
        url: '/projects/disaster-mate/cover.svg',
        caption: 'Illustrative disaster preparedness & weather alert dashboard',
        type: 'Illustration',
        alt: 'Disaster Mate illustrative dashboard preview',
      },
      {
        url: '/projects/disaster-mate/screen-1.svg',
        caption: 'Illustrative Gemini AI emergency guidance chatbot',
        type: 'Illustration',
        alt: 'Disaster Mate AI chatbot illustration',
      },
      {
        url: '/projects/disaster-mate/screen-2.svg',
        caption: 'Illustrative safety checklists & mobile emergency view',
        type: 'Illustration',
        alt: 'Disaster Mate emergency checklist illustration',
      },
      {
        url: 'https://opengraph.githubassets.com/1/julie249/DisasterMate',
        caption: 'GitHub repository social preview',
        type: 'Mockup',
        alt: 'Disaster Mate GitHub repository preview',
      },
    ],
    order: 3,
  },
];

export const initialSkills = [
  { name: 'C', category: 'Languages', proficiency: 82, order: 1 },
  { name: 'C++', category: 'Languages', proficiency: 85, order: 2 },
  { name: 'JavaScript', category: 'Languages', proficiency: 90, order: 3 },
  { name: 'React.js', category: 'Frontend', proficiency: 90, order: 4 },
  { name: 'Tailwind CSS', category: 'Frontend', proficiency: 88, order: 5 },
  { name: 'HTML5', category: 'Frontend', proficiency: 92, order: 6 },
  { name: 'CSS3', category: 'Frontend', proficiency: 88, order: 7 },
  { name: 'Node.js', category: 'Backend', proficiency: 86, order: 8 },
  { name: 'Express.js', category: 'Backend', proficiency: 86, order: 9 },
  { name: 'REST APIs', category: 'Backend', proficiency: 88, order: 10 },
  { name: 'MongoDB', category: 'Databases', proficiency: 85, order: 11 },
  { name: 'MySQL', category: 'Databases', proficiency: 78, order: 12 },
  { name: 'PostgreSQL', category: 'Databases', proficiency: 76, order: 13 },
  { name: 'Git', category: 'Tools', proficiency: 85, order: 14 },
  { name: 'GitHub', category: 'Tools', proficiency: 88, order: 15 },
  { name: 'Data Structures & Algorithms', category: 'CS Fundamentals', proficiency: 86, order: 16 },
  { name: 'OOP', category: 'CS Fundamentals', proficiency: 84, order: 17 },
  { name: 'DBMS', category: 'CS Fundamentals', proficiency: 82, order: 18 },
  { name: 'Problem-Solving', category: 'Soft Skills', proficiency: 90, order: 19 },
  { name: 'Teamwork', category: 'Soft Skills', proficiency: 88, order: 20 },
  { name: 'Adaptability', category: 'Soft Skills', proficiency: 88, order: 21 },
  { name: 'Critical Thinking', category: 'Soft Skills', proficiency: 86, order: 22 },
];

export const initialEducation = [
  {
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    degree: 'B.Tech Computer Science and Engineering',
    score: 'CGPA 7.10',
    period: 'Aug 2023 – Present',
    order: 1,
  },
  {
    institution: 'DSHS High School',
    location: 'Siwan, Bihar',
    degree: 'Intermediate',
    score: '62%',
    period: 'Apr 2021 – Mar 2023',
    order: 2,
  },
  {
    institution: 'DAV Centenary Public School',
    location: 'Siwan, Bihar',
    degree: 'Matriculation',
    score: '84.8%',
    period: 'Apr 2020 – Mar 2021',
    order: 3,
  },
];

export const initialCertificates = [
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: 'Nov 2026',
    certificateUrl: 'https://drive.google.com/file/d/1-htuLumrMbMAPDuxQFK-ms-M40xLjkLo/view',
    credentialId: '',
    badgeImage: '/certs/nptel-cloud.svg',
    order: 1,
  },
  {
    title: 'OCI AI Associate',
    issuer: 'Oracle',
    date: 'Sept 2026',
    certificateUrl: 'https://drive.google.com/file/d/1o2Awk0MMpEMNonMMTDK0AGNo3GhwVgai/view',
    credentialId: '',
    badgeImage: '/certs/oracle-oci.svg',
    order: 2,
  },
];

export const initialAchievements = [
  {
    platform: 'LeetCode',
    title: 'DSA Problems Solved on LeetCode',
    countValue: 190,
    countSuffix: '+',
    date: 'May 2026',
    profileUrl: '',
    order: 1,
  },
  {
    platform: 'GeeksforGeeks',
    title: 'DSA Problems Solved on GeeksforGeeks',
    countValue: 150,
    countSuffix: '+',
    date: 'May 2026',
    profileUrl: '',
    order: 2,
  },
];

export async function seedDatabase({ forceReset = false } = {}) {
  if (forceReset) {
    await Promise.all([
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Education.deleteMany({}),
      Certificate.deleteMany({}),
      Achievement.deleteMany({}),
    ]);
  }

  // Strictly enforce only the 3 curated CV projects without overwriting existing edits
  if (forceReset || env.nodeEnv !== 'production') {
    await Project.deleteMany({ slug: { $nin: ['syncboard', 'trip-pulse', 'disaster-mate'] } });
  }
  for (const proj of initialProjects) {
    await Project.findOneAndUpdate(
      { slug: proj.slug },
      { $setOnInsert: proj },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany(initialSkills);
  }
  if ((await Education.countDocuments()) === 0) {
    await Education.insertMany(initialEducation);
  }
  for (const cert of initialCertificates) {
    await Certificate.findOneAndUpdate(
      { title: cert.title, issuer: cert.issuer },
      { $setOnInsert: cert },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }
  if ((await Achievement.countDocuments()) === 0) {
    await Achievement.insertMany(initialAchievements);
  }

  await SiteConfig.findOneAndUpdate(
    { key: 'default' },
    { $setOnInsert: { key: 'default', statusPillEnabled: true, statusPillText: 'Open to internships and opportunities' } },
    { upsert: true }
  );

  const existingAdmin = await Admin.findOne({ email: env.adminEmail.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12);
    await Admin.create({
      email: env.adminEmail.toLowerCase(),
      passwordHash,
    });
  }

  console.log('[Seed] Portfolio database seeded successfully (3 curated projects)');
}

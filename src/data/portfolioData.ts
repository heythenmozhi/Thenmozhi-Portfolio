import { 
  ProjectItem, 
  EducationItem, 
  ExperienceItem, 
  SkillCategory, 
  CertificationItem, 
  PublicationItem, 
  AchievementItem,
  AdditionalProjectItem,
  ReferenceItem,
  PersonalDetails
} from '../types';

export const PERSONAL_INFO = {
  name: 'THENMOZHI R',
  title: 'FULL STACK DEVELOPER WITH AI | AI ENGINEER',
  shortTitle: 'Full Stack Developer with AI',
  tagline: 'Building intelligent, end-to-end software—from full-stack web platforms and AI-powered applications to Android experiences.',
  email: 'thenmozhiraja22@gmail.com',
  phone: '+91 7010995334',
  githubUrl: 'https://github.com/heythenmozhi',
  linkedinUrl: 'https://www.linkedin.com/in/thenmozhi-r-935422338/',
  location: 'Coimbatore, Tamil Nadu, India',
  institution: 'Sri Shakthi Institute of Engineering and Technology',
  affiliation: 'Affiliated with Anna University',
  batch: '2024 – 2028',
  expectedGraduation: 'September 2028',
  cgpa: '8.3',
  careerGoal: 'To build useful, production-oriented software by combining full-stack engineering, applied AI, and thoughtful product design.',
  summary: 
    'Full Stack Developer with AI and B.Tech Information Technology undergraduate with hands-on experience exploring complete software solutions across web, backend, databases, AI, and mobile. Builds responsive web applications and REST APIs, works with MongoDB and MySQL, and has integrated generative AI capabilities into application workflows. Also interested in Android development with Flutter and Dart, machine learning concepts, and training AI models.',
  careerInterests: [
    'Full Stack Development',
    'Artificial Intelligence',
    'AI Engineering',
    'Machine Learning',
    'Android Application Development',
    'Flutter Application Development',
    'Backend Development',
    'Database Engineering',
    'AI-powered Application Development'
  ],
  strengths: [
    'Quick Learner',
    'Adaptability',
    'Team Collaboration',
    'Time Management',
    'Attention to Detail',
    'Self-Motivated',
    'Continuous Learning'
  ],
  languages: [
    { language: 'English', proficiency: 'Professional Working Proficiency' },
    { language: 'Tamil', proficiency: 'Native / Bilingual Proficiency' }
  ]
};

export const PERSONAL_DETAILS: PersonalDetails = {
  dateOfBirth: '22/01/2007',
  gender: 'Female',
  nationality: 'Indian',
  hometown: 'Palani',
  permanentAddress: 'Barathi Dasan Road, Dindigul Road, Palani',
  phone: '+91 7010995334',
  mobility: 'Willing to relocate anywhere in India'
};

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Sathya T.',
    designation: 'Assistant Professor',
    contact: '9698146506'
  },
  {
    name: 'Prakash S.',
    designation: 'Head of the Department',
    contact: '9942650818'
  }
];

export const DECLARATION = {
  text: 'I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.',
  place: 'Coimbatore',
  name: 'Thenmozhi R'
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering – Information Technology',
    institution: 'Sri Shakthi Institute of Engineering and Technology',
    affiliation: 'Affiliated with Anna University',
    location: 'Coimbatore, Tamil Nadu',
    period: '2024 – 2028 (Expected)',
    expectedGraduation: 'September 2028',
    gradeMetric: 'CGPA',
    gradeValue: '8.3 / 10',
    highlights: [
      'Focusing on Full Stack Web Development, Cloud & AI Systems',
      'Hands-on experience in MERN stack architecture and REST API development',
      'Active participant in university hackathons and national competitive events'
    ]
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Web Technologies',
    description: 'Core web standards, frontend libraries, and API-connected responsive experiences',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Tailwind CSS', 'Responsive Web Design', 'REST API Integration'],
    color: 'emerald'
  },
  {
    category: 'Frontend / UI',
    description: 'Component architecture, reactive client state, and typography',
    skills: ['Responsive UI Design', 'Web Development'],
    color: 'blue'
  },
  {
    category: 'Backend Development',
    description: 'Server-side application development, API design, and integration',
    skills: ['Node.js', 'Express.js', 'Authentication & Authorization', 'PHP'],
    color: 'teal'
  },
  {
    category: 'Programming Languages',
    description: 'Languages used across application development and programming fundamentals',
    skills: ['Java', 'Python', 'C', 'C++'],
    color: 'indigo'
  },
  {
    category: 'Mobile Application Development',
    description: 'Cross-platform mobile development and Android application fundamentals',
    skills: ['Flutter', 'Dart', 'Android Application Development'],
    color: 'blue'
  },
  {
    category: 'AI and Machine Learning',
    description: 'Applied AI interests, foundational ML concepts, and AI-enabled application work',
    skills: ['Artificial Intelligence', 'Machine Learning Fundamentals', 'Data Preprocessing', 'Model Training Fundamentals', 'AI API Integration', 'Gemini API'],
    color: 'indigo'
  },
  {
    category: 'Databases and Backend Services',
    description: 'Database-driven application development and backend data services',
    skills: ['MySQL', 'MongoDB', 'Supabase', 'PostgreSQL'],
    color: 'teal'
  },
  {
    category: 'Developer Tools',
    description: 'Source versioning, production hosting, and developer workflow',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel'],
    color: 'amber'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Web Developer Intern',
    company: 'ApexPlanet Software Pvt. Ltd.',
    period: '11 May 2026 – 24 June 2026',
    duration: '6 Weeks & 2 Days',
    mode: 'Virtual / Online',
    domain: 'Web Development in PHP & MySQL',
    description: 'Participated in assigned web development tasks, project development activities and practical learning exercises. Gained practical exposure to web development workflows.',
    keyPoints: [
      'Successfully completed an internship in Web Development using PHP & MySQL.',
      'Participated in assigned web development tasks, project development activities and practical learning exercises.',
      'Gained practical exposure to web development workflows, server-side scripting, and relational database handling.'
    ],
    skillsUsed: ['PHP', 'MySQL', 'Web Development', 'Server Scripting', 'Database Architecture']
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Skill Nexis',
    period: '29 July 2026 – 09 September 2026',
    duration: '6 Weeks',
    mode: 'Virtual / Online',
    domain: 'Full Stack Web Development (MERN)',
    description: 'Participated in assigned web development tasks, project development activities, and practical learning exercises.',
    keyPoints: [
      'Successfully completed a 6-week internship in Full Stack Web Development using the MERN stack.',
      'Participated in assigned web development tasks, project development activities, and practical learning exercises.',
      'Gained hands-on exposure to React.js, Node.js, Express.js, MongoDB, REST APIs, JWT authentication, CRUD operations, and frontend-backend integration.',
      'Developed and integrated full-stack web applications following practical development workflows.'
    ],
    skillsUsed: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Auth', 'CRUD Operations']
  },
  {
    role: 'AI Engineer Intern',
    company: 'XLevelsUp',
    companyWebsite: 'https://www.xlevelsup.com/',
    period: '01 Oct 2026 – 30 Nov 2026',
    duration: '2 months',
    mode: 'Coimbatore, Tamil Nadu, India',
    domain: 'Python, AI & Machine Learning',
    companyDescription: 'Coimbatore-based company working across branding, websites and e-commerce, marketing, and AI automation.',
    description: 'Gained practical exposure to Python programming, artificial intelligence, and machine learning concepts through guided learning and applied exercises. Contributed to an AI chatbot project for Pratyagra Silks, a production website operated by XLevelsUp.',
    keyPoints: [
      'Built foundational knowledge in Python, AI, and machine learning, including data collection, dataset preparation, and preprocessing.',
      'Explored machine learning workflows, how models learn from data, and foundational concepts for model development, training, and evaluation through practical exercises.',
      'Contributed to an AI chatbot project for Pratyagra Silks, applying AI capabilities within a real client website context.'
    ],
    skillsUsed: ['Python', 'AI Fundamentals', 'Machine Learning Fundamentals', 'Data Preparation', 'Data Preprocessing', 'Model Training Concepts', 'Model Evaluation Fundamentals', 'AI Chatbot']
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'capacity-connect',
    name: 'Capacity Connect',
    subtitle: 'AI-Powered Competency-Based Organizational Learning & Training Platform',
    category: 'Full Stack & AI',
    isFlagship: true,
    coreMessage: 'We do not just deliver training. We measure competency improvement.',
    description: 'Addresses skills gaps and weak measurement of training impact with a competency-based organizational learning platform for assessment, gap identification, and personalized training recommendations.',
    longDescription: 'Capacity Connect bridges corporate and academic skill disparities through an automated 8-step closed-loop competency architecture: Assess → Identify Skill Gap → Match Trainer → Recommend Training → Learn → Measure Improvement. It replaces generic static curriculums with personalized learning journeys powered by real-time analytics and generative intelligence.',
    keyFeatures: [
      'Competency assessment with skill-gap identification and benchmarking',
      'Automated trainer recommendation and intelligent scheduling',
      'Personalized adaptive learning pathways based on baseline score',
      'Continuous progress analytics measuring post-training improvement',
      'Role-based dashboards for Learners, Instructors, and Administrators'
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API'],
    aiIntegration: 'Google Gemini API for competency analysis, assessment/MCQ generation, and trainer-recommendation reasoning',
    workflow: [
      'Assess',
      'Analyze',
      'Identify Skill Gap',
      'Personalize',
      'Match Trainer',
      'Train',
      'Re-Assess',
      'Improve'
    ],
    userRoles: ['Learners / Employees', 'Domain Trainers', 'HR & Organization Admins'],
    teamMembers: ['Thenmozhi R (Full Stack Developer & AI Integration)', 'Academic & Industry Mentors'],
    githubUrl: 'https://github.com/heythenmozhi/Capacity-Connect',
    liveUrl: 'https://capacity-connect-lovat-phi.vercel.app'
  },
  {
    id: 'finishly',
    name: 'Finishly',
    subtitle: 'Flutter Productivity & Task Management Application',
    category: 'Android / Mobile Application',
    isFeatured: true,
    imageUrl: 'https://raw.githubusercontent.com/heythenmozhi/Finishly/main/assets/finishly_full_logo.png',
    description: 'Independently developed a complete Flutter and Dart productivity application for personal task management and organization workspaces, backed by Supabase authentication and PostgreSQL.',
    longDescription: 'Finishly brings personal productivity and organization-based task management together in a native Flutter application. Its published implementation includes authentication, task and note workflows, recurring schedules, reminders, organization workspaces, productivity views, and Supabase-backed data. The repository checklist also documents features still marked as schema/API foundations rather than finished UI, so those are not presented as completed functionality here.',
    keyFeatures: [
      'Personal and organization task workflows with task assignment and recurring schedules',
      'Account creation, sign-in, password recovery, and persisted sessions',
      'Task search, filters, tags, notes, subtasks, and activity history',
      'Custom-time reminders, notifications, productivity dashboards, and reports',
      'Flutter/Dart app architecture with Supabase authentication and PostgreSQL data'
    ],
    techStack: ['Flutter', 'Dart', 'Supabase Auth', 'PostgreSQL', 'Row Level Security'],
    githubUrl: 'https://github.com/heythenmozhi/Finishly'
  },
  {
    id: 'tasktracker',
    name: 'Task Tracker',
    subtitle: 'Personal & Organization Task Management App',
    category: 'Full Stack / Mobile Productivity',
    isFeatured: true,
    imageUrl: 'https://raw.githubusercontent.com/heythenmozhi/TaskTracker/main/assets/icon/TaskTracker.png',
    description: 'Flutter task-management application with separate personal and organization workflows, recurring tasks, role-aware organization filtering, and Supabase-backed data.',
    longDescription: 'TaskTracker is a Flutter application that models personal and organization tasks separately, supports recurring task rules and task assignment, and connects authentication and persistence through Supabase. The public repository documents a local SQLite checklist prototype alongside the newer Supabase-backed application path.',
    keyFeatures: [
      'Personal and organization task modes with organization-scoped task access',
      'Recurring task rules and generated task instances',
      'Organization role-aware filtering and task assignment',
      'Supabase authentication and PostgreSQL-backed data operations',
      'Flutter application for Android and other Flutter-supported platforms'
    ],
    techStack: ['Flutter', 'Dart', 'Supabase Auth', 'Supabase / PostgreSQL', 'SQLite'],
    githubUrl: 'https://github.com/heythenmozhi/TaskTracker'
  },
  {
    id: 'pratyagra-silks-ai-chatbot',
    name: 'Pratyagra Silks AI Chatbot',
    subtitle: 'AI Engineering Internship Project · XLevelsUp',
    category: 'AI Engineering / Chatbot',
    isFeatured: true,
    imageUrl: '/pratyagra-silks-thumbnail.svg',
    description: 'Contributed to an AI-powered conversational assistant integrated into the Pratyagra Silks production website to help visitors find relevant business information.',
    longDescription: 'Developed as part of the AI Engineer Internship at XLevelsUp for its client Pratyagra Silks. The chatbot is integrated into the client’s production website; XLevelsUp is the internship company and website operator, while Pratyagra Silks is the business the experience serves. The public portfolio does not expose the client dataset or private implementation details.',
    keyFeatures: [
      'Conversational assistance embedded in the Pratyagra Silks production website',
      'Contextual responses based on prepared Pratyagra Silks business information',
      'Practical AI application development in a real client website context'
    ],
    techStack: ['AI Integration', 'Business Information Preparation', 'Website Integration']
  },
  {
    id: 'CampusMarketplace',
    name: 'Campus Marketplace',
    subtitle: 'Campus-Focused Peer-to-Peer Trading Platform',
    category: 'Full Stack Web',
    description: 'A campus marketplace where students can list, discover, and manage items for sale or exchange within their college community.',
    longDescription: 'The public repository describes a React/Vite/TypeScript application with a Node.js backend and SQLite database. Its listed features include account access, sale listings, search, favorites, item details, and listing management.',
    keyFeatures: [
      'User authentication with login and signup',
      'Create and manage item listings',
      'Browse, search, save favorites, and view item details'
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Node.js', 'SQLite'],
    githubUrl: 'https://github.com/heythenmozhi/CampusMarketplace'
  },
  {
    id: 'CollegeRideSharingApp',
    name: 'College Ride Sharing',
    subtitle: 'Peer-to-Peer Campus Commute Coordination System',
    category: 'Full Stack Web',
    description: 'Developed a web application connecting college students for shared travel and coordinated ride planning.',
    longDescription: 'Engineered a student commute platform enabling campus peers to coordinate shared transit, reduce travel costs, and decrease campus parking congestion. Features ride posting, route matching, and secure communication channels.',
    keyFeatures: [
      'Student signup, authentication, and verified identity profiles',
      'Ride posting with pickup points, departure schedule, and available seats',
      'Real-time ride searching, route matching, and seat booking requests',
      'Frontend coordination interface with driver contact sharing'
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'Tailwind CSS'],
    githubUrl: 'https://github.com/heythenmozhi/CollegeRideSharingApp'
  },
  {
    id: 'CareerPilot-Ai',
    name: 'CareerPilot',
    subtitle: 'AI-Powered Interactive Career Guidance & Skill-Gap Platform',
    category: 'Full Stack & AI',
    description: 'Built an AI-powered career guidance platform to help students explore career paths and plan their professional development.',
    longDescription: 'CareerPilot empowers students to navigate modern tech career trajectories. It evaluates individual student skills, highlights prerequisite gaps for target job profiles, and generates actionable, milestone-based learning plans using artificial intelligence.',
    keyFeatures: [
      'Interactive career path exploration across modern tech domains',
      'Personalized skill-gap analysis comparing current skills with industry standards',
      'AI-driven milestone recommendations and learning curriculum suggestions',
      'Progress tracking with dynamic visual skill badges'
    ],
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'AI'],
    aiIntegration: 'AI-driven skill-gap analysis and personalized career milestone recommendations',
    githubUrl: 'https://github.com/heythenmozhi/CareerPilot-Ai'
  },
  {
    id: 'NBA-Mapping-System',
    name: 'NBA CO-PO Mapping System',
    subtitle: 'Academic Accreditation Outcome Mapping & Matrix Validation Platform',
    category: 'Academic & Systems',
    description: 'Developing a full-stack CO/PO/PSO academic outcome mapping system for accreditation workflows, including faculty login, dashboard, course details, and syllabus management.',
    longDescription: 'A specialized academic workflow system designed for engineering colleges undergoing National Board of Accreditation (NBA) audits. Automates complex Course Outcome (CO) to Program Outcome (PO) and Program Specific Outcome (PSO) matrix correlation calculations with strict accreditation compliance.',
    keyFeatures: [
      'Faculty authentication, departmental dashboards, and syllabus management',
      'PDF syllabus upload and automated parsing for Course Outcomes',
      'Matrix correlation editor with backend validation enforcing blank cells (never zero) for non-correlated outcomes',
      'Comprehensive React/Vite/Tailwind frontend with 14+ dedicated views and collapsible navigation'
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API'],
    // Repository currently has no public source files; retain this existing project card without a code link.
    aiIntegration: 'Gemini API integration for automated course syllabus parsing and outcome taxonomy alignment'
  },
  {
    id: 'Student-Career-Enhancement-Analyzer',
    name: 'Student Career Enhancement Analyzer',
    subtitle: 'Predictive Competency & Career Trajectory Research System',
    category: 'Full Stack & AI',
    description: 'Research-oriented project focused on analyzing and enhancing student career outcomes; published as a peer-reviewed research paper in the Journal of Advance and Future Research.',
    longDescription: 'A comprehensive academic and career analytics engine that tracks longitudinal student competencies across programming, technical problem solving, and soft skills to predict and enhance placement readiness.',
    keyFeatures: [
      'Multi-dimensional student skill evaluation framework',
      'Predictive career trajectory modeling and vulnerability detection',
      'Validated through peer-reviewed research and formal publication',
      'Journal of Advance and Future Research Publication (App: 202441119642)'
    ],
    techStack: ['Python', 'Web Analytics', 'Full Stack Architecture']
  },
  {
    id: 'learnify',
    name: 'Learnify – Learning Platform for Students',
    category: 'Education / Web Application',
    description: 'Educational web application for students in Classes 1–6 with interactive modules and gamified learning.',
    longDescription: 'Learnify is listed among the portfolio’s existing projects and publications. A matching public repository was not identified, so no repository or deployment link is attached.',
    keyFeatures: ['Interactive learning modules', 'Student-focused learning experience'],
    techStack: ['Web Technologies']
  },
  {
    id: 'medicine-reminder',
    name: 'Medicine Reminder Application',
    category: 'Productivity / Web Application',
    description: 'Application concept for scheduling, monitoring, and tracking medication reminders.',
    keyFeatures: ['Medication schedule management', 'Reminder tracking'],
    techStack: ['JavaScript', 'Web Technologies']
  },
  {
    id: 'python-hangman',
    name: 'Python Hangman Console',
    category: 'Python / Console Application',
    description: 'Console-based word-guessing game with random word selection, guess tracking, and win/loss handling.',
    keyFeatures: ['Random word selection', 'Guess and attempt tracking', 'Win/loss conditions'],
    techStack: ['Python'],
    githubUrl: 'https://github.com/heythenmozhi/PYTHON-HANGMAN-CONSOLE'
  },
  {
    id: 'social-post-app',
    name: '3W Social Post Application',
    subtitle: 'Full-Stack Social Feed Internship Assignment',
    category: 'Full Stack Web',
    description: 'A full-stack social posting application with account access and an interactive public feed.',
    keyFeatures: ['Signup and login with bcrypt/JWT', 'Create text or image-URL posts', 'Public feed with likes and comments'],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'bcrypt', 'JWT'],
    githubUrl: 'https://github.com/heythenmozhi/3w-full-stack-social-post-app'
  },
  {
    id: 'recipebox-flutter',
    name: 'Recipe Box',
    subtitle: 'Flutter Recipe App',
    category: 'Android / Mobile Application',
    description: 'Flutter recipe app that connects to the DummyJSON Recipes API for browsing and searching recipes.',
    keyFeatures: ['Paginated recipe browsing and API search', 'Recipe details with ingredients and instructions', 'Validated recipe submission flow and saved favorites'],
    techStack: ['Flutter', 'Dart', 'DummyJSON API', 'shared_preferences'],
    githubUrl: 'https://github.com/heythenmozhi/recipebox-flutter'
  },
  {
    id: 'mern-ecommerce-capstone',
    name: 'My Ecommerce Capstone',
    category: 'Full Stack Web',
    description: 'MERN commerce application with product discovery, cart workflows, accounts, and order management.',
    keyFeatures: ['JWT signup and login', 'Product listing and search with cart', 'Order creation/history and admin product management'],
    techStack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    githubUrl: 'https://github.com/heythenmozhi/MERN-E-Commerce-Capstone'
  },
  {
    id: 'task-manager-application',
    name: 'Task Manager Application',
    category: 'Full Stack Web / Productivity',
    description: 'MERN task manager with authenticated task CRUD, filtering, protected routes, and image uploads.',
    keyFeatures: ['JWT authentication and protected routes', 'Create, view, update, filter, and delete tasks', 'Image upload and preview'],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Multer'],
    githubUrl: 'https://github.com/heythenmozhi/Task-Manager-Application'
  },
  {
    id: 'techsphere-blog-ui',
    name: 'TechSphere Blog UI',
    subtitle: 'Searchable Technology Article Interface',
    category: 'Frontend / Web Application',
    description: 'Responsive React blog interface with locally stored article data and interactive search and category filters.',
    keyFeatures: ['Live article search', 'Composable category filtering', 'Responsive article-card layout and empty state'],
    techStack: ['React', 'Vite', 'JavaScript', 'CSS', 'JSON'],
    githubUrl: 'https://github.com/heythenmozhi/React-Blog-UI'
  },
  {
    id: 'brewroom-cafe-app',
    name: 'The Brew Room Cafe',
    category: 'Web Application / E-Commerce UI',
    imageUrl: 'https://raw.githubusercontent.com/heythenmozhi/brewroom-cafe-app/main/brewroom-sparkle-main/src/assets/hero-coffee.jpg',
    description: 'Cafe website with dedicated menu, ordering, reservation, and administration routes.',
    keyFeatures: ['Cafe landing page with menu and gallery sections', 'Menu, order, and reservation pages', 'Admin login and dashboard routes with cart and authentication contexts'],
    techStack: ['React', 'TypeScript', 'Vite', 'React Router', 'Tailwind / shadcn UI'],
    githubUrl: 'https://github.com/heythenmozhi/brewroom-cafe-app'
  },
  {
    id: 'todo-list-skillnexis',
    name: 'To-Do List & Notes REST API',
    category: 'Backend / API Development',
    description: 'Backend assignment implementing authenticated REST APIs for to-do items and notes.',
    keyFeatures: ['Registration and login with password hashing', 'JWT-protected to-do CRUD routes', 'JWT-protected notes CRUD routes'],
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs', 'Postman'],
    githubUrl: 'https://github.com/heythenmozhi/todo-list-SkillNexis'
  },
  {
    id: 'jpg-organizer-python',
    name: 'JPG Organizer',
    category: 'Python / Utility',
    description: 'Small Python programming assignment for organizing JPG images.',
    keyFeatures: ['JPG file organization utility'],
    techStack: ['Python'],
    githubUrl: 'https://github.com/heythenmozhi/JPG-ORGANIZER-PYTHON'
  },
  {
    id: 'python-chatbot-simulator',
    name: 'Python Chatbot Simulator',
    category: 'AI / Python Fundamentals',
    description: 'Console chatbot demonstrating keyword-based, rule-driven responses in Python; it is a simulator, not a trained AI model.',
    keyFeatures: ['Recognizes a set of predefined phrases', 'Responds with scripted replies', 'Exits on a farewell command'],
    techStack: ['Python'],
    githubUrl: 'https://github.com/heythenmozhi/CHATBOT-SIMULATOR-python'
  },
  {
    id: 'course-card',
    name: 'Course Card UI',
    category: 'Frontend / UI Component',
    description: 'Small course-card interface with a button.',
    keyFeatures: ['Course presentation card', 'Button interaction'],
    techStack: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/heythenmozhi/COURSE-CARD'
  },
  {
    id: 'php-blog-task4',
    name: 'PHP Blog Project – Task 4',
    category: 'Backend / Web Application',
    description: 'PHP blog project with CRUD operations, authentication, validation, roles, search, and pagination.',
    keyFeatures: ['Create, edit, and delete posts', 'Authentication and role handling', 'Search and pagination'],
    techStack: ['PHP', 'MySQL'],
    githubUrl: 'https://github.com/heythenmozhi/PHP-internship---task-4'
  },
  {
    id: 'php-blog-task5',
    name: 'PHP Blog Management System – Task 5',
    category: 'Backend / Web Application',
    description: 'PHP/MySQL blog management project with account sessions, editorial roles, and post management.',
    keyFeatures: ['Registration and login with password hashing', 'Admin/editor roles', 'CRUD posts, search, and pagination'],
    techStack: ['PHP', 'MySQL'],
    githubUrl: 'https://github.com/heythenmozhi/task-5'
  },
  {
    id: 'php-crud-task2',
    name: 'PHP CRUD Operations – Task 2',
    category: 'Backend / Web Application',
    description: 'Small PHP internship assignment focused on CRUD operations.',
    keyFeatures: ['Create, read, update, and delete workflow'],
    techStack: ['PHP'],
    githubUrl: 'https://github.com/heythenmozhi/PHP-internship---task2'
  },
  {
    id: 'yuva-data-preprocessing',
    name: 'Student Performance Data Preprocessing',
    category: 'AI / Machine Learning',
    description: 'Python workflow for exploring and preparing a student-performance dataset, including missing values, duplicates, encoding, scaling, and EDA.',
    keyFeatures: ['Dataset inspection and cleaning', 'Categorical encoding and feature scaling', 'Reusable preprocessing script and notebook'],
    techStack: ['Python', 'NumPy', 'Pandas', 'scikit-learn'],
    githubUrl: 'https://github.com/heythenmozhi/Yuva-internship-python--1'
  },
  {
    id: 'yuva-supervised-ml',
    name: 'Supervised Machine Learning Models',
    category: 'AI / Machine Learning',
    description: 'Python exercises training and evaluating introductory classification and regression models.',
    keyFeatures: ['Linear and logistic regression, decision tree, random forest, and KNN', 'Classification and regression metrics', 'Result export to CSV'],
    techStack: ['Python', 'scikit-learn'],
    githubUrl: 'https://github.com/heythenmozhi/Yuva-internship-python--2'
  },
  {
    id: 'yuva-unsupervised-ml',
    name: 'Clustering Analysis & Model Evaluation',
    category: 'AI / Machine Learning',
    description: 'Unsupervised-learning exercise comparing clustering approaches and evaluating results on a reproducible synthetic dataset.',
    keyFeatures: ['K-Means and hierarchical clustering', 'Elbow and silhouette-based cluster selection', 'PCA visualization and cluster evaluation metrics'],
    techStack: ['Python', 'scikit-learn', 'PCA'],
    githubUrl: 'https://github.com/heythenmozhi/Yuva-internship-python--3'
  },
  {
    id: 'yuva-iris-prediction-api',
    name: 'Iris Flower Prediction API',
    category: 'AI / Machine Learning / Backend API',
    description: 'Educational ML application that trains a classifier for the Iris dataset and serves predictions through a Flask REST endpoint.',
    keyFeatures: ['Data preprocessing and train/test evaluation', 'Logistic Regression model serialization', 'Flask /predict endpoint returning a class and confidence'],
    techStack: ['Python', 'scikit-learn', 'Flask', 'REST API', 'Joblib'],
    githubUrl: 'https://github.com/heythenmozhi/Yuva-internship-python--4'
  },
  {
    id: 'portfolio-website',
    name: 'Thenmozhi R Portfolio',
    category: 'Frontend / Web Application',
    description: 'This responsive React portfolio presents project case studies, professional experience, skills, education, and contact details.',
    keyFeatures: ['Responsive single-page layout', 'Interactive project detail modals', 'Animated navigation, section entrances, and light/dark theme'],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion'],
    githubUrl: 'https://github.com/heythenmozhi/Thenmozhi-R-portfolio'
  },
  {
    id: 'full-stack-ai-roadmap',
    name: 'Full Stack Developer with AI Roadmap',
    category: 'Frontend / Learning Application',
    description: 'Interactive learning roadmap for progressing through web development, full-stack engineering, and AI engineering topics.',
    keyFeatures: ['Structured learning stages and skill tracking', 'Searchable interactive roadmap and skill tree', 'Progress dashboard, streak tracking, and theme support'],
    techStack: ['React', 'JavaScript', 'JSX', 'Tailwind CSS', 'Lucide React'],
    githubUrl: 'https://github.com/heythenmozhi/Full-stack-developer-Roadmap'
  }
];

export const ADDITIONAL_PROJECTS: AdditionalProjectItem[] = [
  {
    title: 'Learnify – Learning Platform for Students',
    period: 'Aug 2025 – Dec 2025',
    description: 'Educational web application designed for students in Class 1–6 with interactive modules and gamified learning.',
    tech: 'React.js, Web Technologies'
  },
  {
    title: 'Medicine Reminder Application',
    period: 'Jul 2025 – Sep 2025',
    description: 'Web application to schedule, monitor, and track medication reminders with alerting mechanisms.',
    tech: 'JavaScript, Web Technologies'
  },
  {
    title: 'Python Hangman Console',
    period: 'Console Application',
    description: 'Console-based Hangman word guessing game with interactive game states and vocabulary dictionary built in Python.',
    tech: 'Python'
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    name: 'AI Engineer Internship Certificate',
    issuer: 'XLevelsUp',
    category: 'AI Engineering Internship',
    period: 'October 1 – November 30',
    status: 'issued'
  },
  {
    name: 'ReactJS Course',
    issuer: 'Unstop',
    category: 'Frontend & UI'
  },
  {
    name: 'Full Stack Developer Internship',
    issuer: 'Skill Nexis',
    category: 'Full Stack MERN'
  },
  {
    name: 'Web Developer in PHP & MySQL Internship',
    issuer: 'ApexPlanet Software Pvt. Ltd.',
    category: 'Web & Databases'
  },
  {
    name: 'Git Training',
    issuer: 'SkillUp',
    category: 'Developer Tools'
  },
  {
    name: 'CS105: Introduction to Python',
    issuer: 'Saylor Academy',
    category: 'Programming Languages',
    grade: 'Grade: 92.10% (36 hours)'
  },
  {
    name: 'Use Generative AI for Software Development',
    issuer: 'IBM SkillsBuild',
    category: 'Artificial Intelligence'
  },
  {
    name: 'Prompt Engineering',
    issuer: 'Infosys Springboard',
    category: 'Generative AI',
    date: '24 May 2026'
  },
  {
    name: 'Learn the Basics of Web Accessibility',
    issuer: 'Microsoft',
    category: 'Frontend & UI'
  },
  {
    name: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
    category: 'AI & Analytics',
    date: '25 March 2026'
  },
  {
    name: 'Introduction to Generative AI Concepts',
    issuer: 'Microsoft',
    category: 'Artificial Intelligence'
  },
  {
    name: 'AI/ML Mastery',
    issuer: 'Unstop',
    category: 'Machine Learning & AI'
  }
];

export const PUBLICATIONS_DATA: PublicationItem[] = [
  {
    title: 'Student Career Enhancement Analyzer',
    status: 'Published',
    date: '06/05/2026',
    applicationNumber: '202441119642',
    description: 'Published in Journal of Advance and Future Research. Research on algorithmic modeling of academic competencies to predict and enhance placement and professional readiness.'
  },
  {
    title: 'Learnify',
    status: 'Published',
    date: '01/12/2025',
    applicationNumber: '202541119662',
    description: 'Published in Journal of Advance and Future Research. Research on digital pedagogical interfaces and engagement architectures for early-grade learning.'
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: 'SIH Internal Hackathon',
    category: 'Top Performer',
    description: 'Recognized as Top Performer on 25/08/2026 for building full-stack technical solutions addressing national problem statements.'
  },
  {
    title: "HackSprint '26 (24-Hour Hackathon)",
    category: 'Hackathon Participant',
    description: 'Participated in the intense 24-hour hackathon conducted by the AI Research Laboratory at Sri Shakthi Institute of Engineering & Technology (22–23 July 2026).'
  },
  {
    title: 'AI & Technology Quiz 2026',
    category: 'Quiz Participant',
    description: 'Participated in the competitive AI & Technology Quiz conducted by Campus Unite.'
  },
  {
    title: 'DevQuest 2.0',
    category: 'International Challenge',
    description: 'Participated in the International Frontend, C, C++, DSA, AI & Computer Science Challenge.'
  },
  {
    title: 'AI Trivia Challenge (AI Arena 2026)',
    category: 'MCQ Competition',
    description: 'Participated in the competitive online MCQ Quiz Competition covering core artificial intelligence concepts.'
  },
  {
    title: 'AWS Summer Meetup 2026',
    category: 'AWS User Group',
    description: 'Attended specialized technical tracks: Building Production-Ready AI Agents with Amazon Bedrock AgentCore & Building an AI Startup on AWS: From Zero to Production in Coimbatore.'
  }
];

export const VOLUNTEER_EXPERIENCE = [
  {
    title: 'Women Empowerment Awareness',
    description: 'Participated in an awareness initiative focused on promoting women empowerment and social awareness.'
  }
];

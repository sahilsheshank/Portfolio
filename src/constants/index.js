import project2 from "../assets/projects/project2.png";
import socials from "../assets/projects/socials.png";
import nutrify from "../assets/projects/nutrify.png";
import project5 from "../assets/projects/project5.png";

export const RESUME_URL =
  "https://drive.google.com/uc?export=download&id=10AycNE3DVPYuV3--Op1pU6-spo_9M90h";

export const SOCIALS = {
  github: "https://github.com/sahilsheshank",
  linkedin: "https://www.linkedin.com/in/sahilsheshank/",
  leetcode: "https://leetcode.com/u/sahil_sheshank/",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const HERO_ROLE = "Full stack software engineer";

export const HERO_CONTENT = `Software Engineer at Centralogic, building scalable full stack applications with React, Next.js, Node.js, and GraphQL. Passionate about clean architecture, performance optimization, and delivering real world impact.`;

export const HERO_STATS = [
  { value: "1+", label: "Year shipping production apps" },
  { value: "85%+", label: "Test coverage on owned modules" },
  { value: "40%", label: "Fewer security vulnerabilities" },
  { value: "0", label: "Critical defects at release" },
];

export const ABOUT_TEXT = `I'm a Software Engineer at Centralogic Consultancy, Pune, where I led a squad of 4 engineers to deliver a critical module for Monotype Fonts — shipped on time, with zero critical production defects. I specialize in full stack development across React, Next.js, Node.js, and GraphQL, with production experience in both PostgreSQL and MongoDB.

Previously at Tech Superior Consulting, I engineered an enterprise grade operations portal as part of an Agile team, lowering client reported issues by 30% through REST API integration and critical bug fixes.

I hold a BTech in Computer Science (CGPA 8.3) from Dev Bhoomi Uttarakhand University (2025). I care deeply about code quality, security (SonarQube, Checkmarx), and shipping software that actually makes a difference.`;

export const EDUCATION = {
  school: "Dev Bhoomi Uttarakhand University",
  degree: "BTech in Computer Science",
  years: "2021 – 2025",
  grade: "CGPA 8.3",
};

export const TAGLINE =
  "I turn product ideas into fast, well tested web apps that ship on time and stay reliable in production.";

export const EXPERIENCES = [
  {
    year: "Sep 2025 – Present",
    start: "2025-09",
    metrics: [
      { value: "4", label: "Engineers led" },
      { value: "85%+", label: "Test coverage" },
      { value: "40%", label: "Fewer security issues" },
    ],
    end: null,
    role: "Software Engineer",
    company: "Centralogic Consultancy",
    location: "Pune, Maharashtra",
    bullets: [
      "Led a squad of 4 engineers to deliver a critical module for Monotype Fonts — on time with zero critical production defects.",
      "Engineered a nested folder system for organising fonts, supporting folders up to 18 levels deep with font lists inside them, plus copy and paste of entire folder trees that preserves their full structure.",
      "Contributed to REST APIs powering the font search feature, retrieving and shaping results from a search index.",
      "Architected REST & GraphQL API integrations and introduced caching across key modules using GraphQL's cache-and-network policy and Redux, cutting API calls by 25% and improving backend modularity and data load times.",
      "Built reusable, type safe UI components in React and TypeScript with Tailwind CSS, backed by unit tests, keeping the module consistent, maintainable, and ready to release.",
      "Strengthened code quality and security through SonarQube & Checkmarx, reaching 85%+ test coverage and cutting vulnerabilities by 40%.",
    ],
    technologies: ["React", "TypeScript", "GraphQL", "Redux", "Caching", "REST APIs", "Tailwind CSS", "SonarQube", "Checkmarx", "Unit Testing", "Agile"],
  },
  {
    year: "May 2025 – Aug 2025",
    start: "2025-05",
    metrics: [
      { value: "30%", label: "Fewer client issues" },
      { value: "12%", label: "Faster page loads" },
      { value: "6", label: "Person Agile team" },
    ],
    end: "2025-08",
    role: "Software Engineer",
    company: "Tech Superior Consulting",
    location: "Gurugram, Haryana",
    bullets: [
      "Engineered an enterprise grade operations portal for the steel industry on Next.js, Node.js and PostgreSQL, digitizing workflows from end to end and eliminating manual processes in a six member Agile team.",
      "Developed Node.js REST APIs for calculation heavy steel operations, handling deeply nested data and computing derived production metrics on the server.",
      "Built a Jira style task management system for the CRM, with drag and drop Kanban boards using React DnD covering every task status, and REST APIs persisting every status change in PostgreSQL.",
      "Integrated the APIs with the Next.js frontend and resolved critical bugs in legacy systems, lowering client reported issues by 30%.",
      "Refactored legacy codebase and optimized state management, reducing average page load time by 12% and improving overall performance.",
    ],
    technologies: ["Next.js", "TypeScript", "React DnD", "PostgreSQL", "Tailwind CSS", "ShadCN", "Node.js", "REST APIs", "Agile"],
  },
  {
    year: "Jun 2024 – Aug 2024",
    start: "2024-06",
    metrics: [
      { value: "90%+", label: "Subtitle accuracy" },
      { value: "6 to 7", label: "Caption styles" },
    ],
    end: "2024-08",
    role: "Frontend Developer Intern",
    company: "Koders Corporation",
    location: "On site, Dehradun",
    bullets: [
      "Developed a video subtitle extraction and embedding tool using Whisper AI and FFmpeg, achieving 90%+ subtitle accuracy and adding 6 to 7 caption overlay styles and effects for enhanced visual presentation.",
      "Engineered a responsive ecommerce frontend in Next.js with REST API integration, ensuring reliable data rendering.",
    ],
    technologies: ["Next.js", "Tailwind CSS", "REST APIs", "SSR", "Whisper AI", "JavaScript"],
  },
];

export const PROJECTS = [
  {
    title: "Calorie Estimation & Tracking",
    category: "Health and fitness",
    highlights: [
      "Real time calorie monitoring with ~92% accuracy",
      "REST APIs with tailored calorie calculations",
      "Authentication and a comprehensive food database",
    ],
    github: "https://github.com/sahilsheshank/Food_Recognition_webApp",
    liveUrl: "https://food-recognition-web-app.vercel.app/",
    image: nutrify,
    description:
      "Fitness web app with authentication, real time calorie monitoring with ~92% accuracy, personalized calorie calculations, and a comprehensive food database.",
    technologies: ["React.js", "MongoDB", "Express.js", "Node.js", "Tailwind CSS", "Context API"],
  },
  {
    title: "AI Content Generator",
    category: "Generative AI",
    highlights: [
      "Gemini API powered, user driven content generation",
      "Code generation, bug fixing, rewriting and SEO tools",
      "Clerk authentication with a responsive Next.js UI",
    ],
    github: "https://github.com/sahilsheshank/Ai-content-generator",
    liveUrl: "https://ai-content-generator-5.onrender.com",
    image: project2,
    description:
      "Responsive content generation platform powered by the Gemini API. It supports code generation, bug fixing, grammar refinement, plagiarism free rewriting, and YouTube SEO optimization.",
    technologies: ["Next.js", "TypeScript", "Gemini API", "Clerk", "REST APIs", "Node.js"],
  },
  {
    title: "Socials: Social Media Platform",
    category: "Full stack MERN",
    highlights: [
      "Instagram style stories that expire after 24 hours, with view tracking",
      "Private accounts, follow requests and friend of friend suggestions",
      "JWT auth in httpOnly cookies, rate limiting and 37 automated API tests",
    ],
    github: "https://github.com/sahilsheshank/social-media",
    image: socials,
    description:
      "Full stack social network with posts, comments, likes, stories, private accounts and personalised suggestions. A layered Express 5 API with cursor pagination, image processing and Cloudinary storage, and a responsive React and Tailwind UI with dark mode.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "Cloudinary", "Zod"],
  },
  {
    title: "Crypto Currency Tracker",
    category: "Live market data",
    highlights: [
      "Live cryptocurrency prices from a public API",
      "Redux Toolkit state with Firebase authentication",
    ],
    github: "https://github.com/sahilsheshank/Crypto_currency_webApp",
    image: project5,
    description:
      "Cryptocurrency tracking website with live API data, Redux Toolkit state management, and Firebase authentication.",
    technologies: ["React.js", "Redux Toolkit", "Firebase", "Tailwind CSS"],
  },
];

// Daily drivers, with where each one shows up in my work
export const CORE_STACK = [
  { name: "React.js", note: "Reusable, type safe UI components" },
  { name: "Next.js", note: "SSR apps and enterprise portals" },
  { name: "TypeScript", note: "Typed modules across the stack" },
  { name: "Node.js", note: "APIs and backend services" },
  { name: "GraphQL", note: "API integrations at Centralogic" },
  { name: "Tailwind CSS", note: "Consistent, responsive styling" },
];

// Grouped from the resume skills section
export const SKILL_GROUPS = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "C++", "SQL", "HTML", "CSS"] },
  { title: "Frontend", items: ["React.js", "Next.js", "Redux", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "GraphQL", "REST APIs"] },
  { title: "Databases", items: ["MongoDB", "PostgreSQL"] },
  { title: "DevOps and cloud", items: ["AWS", "Docker", "GitHub Actions", "Linux", "CI/CD"] },
  { title: "Testing and quality", items: ["Vitest", "Zod", "Formik", "SonarQube", "Checkmarx"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "Figma", "Jira"] },
];

export const CONTACT = {
  address: "Pune, Maharashtra, India",
  phoneNo: "+91 7563968215",
  email: "sahil.sheshank@gmail.com",
};

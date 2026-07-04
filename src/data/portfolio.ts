import type {
  NavLink,
  SkillCategory,
  TechIcon,
  Project,
  PersonalInfo,
} from "../types";

export const personalInfo: PersonalInfo = {
  name: "vidya",
  role: "Full Stack Developer",
  email: "vidyadhar1907@gmail.com",
  github: "https://github.com/vidyadhar1119",
  linkedin: "https://linkedin.com/in/vidyadhar19",
  location: "India",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skillCategories: SkillCategory[] = [
  {
    icon: "Palette",
    title: "Frontend Architecture",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Angular" },
    ],
  },

  {
    icon: "Server",
    title: "Backend & Databases",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Python" },
      { name: "MongoDB" },
      { name: "PostgreSQL (Supabase)" },
    ],
  },

  {
    icon: "Zap",
    title: "DevOps & Cloud Security",
    skills: [
      { name: "AWS" },
      { name: "Docker" },
      { name: "CI/CD Pipelines" },
      { name: "Github Version Control" },
      { name: "Linux / Bash" },
      { name: "Generative AI Integration" },
    ],
  },
];

export const techIcons: TechIcon[] = [
  { name: "HTML5", iconClass: "devicon-html5-plain colored" },
  { name: "CSS3", iconClass: "devicon-css3-plain colored" },
  { name: "JavaScript (ES6+)", iconClass: "devicon-javascript-plain colored" },
  { name: "TypeScript", iconClass: "devicon-typescript-plain colored" },
  { name: "React", iconClass: "devicon-react-original colored" },
  { name: "Angular", iconClass: "devicon-angularjs-plain colored" },
  { name: "Node.js", iconClass: "devicon-nodejs-plain colored" },
  { name: "Express.js", iconClass: "devicon-express-original" },
  { name: "Python", iconClass: "devicon-python-plain colored" },
  { name: "MongoDB", iconClass: "devicon-mongodb-plain colored" },
  {
    name: "PostgreSQL (Supabase)",
    iconClass: "devicon-postgresql-plain colored",
  },
  {
    name: "AWS",
    iconClass: "devicon-amazonwebservices-plain-wordmark colored",
  },
  { name: "Docker", iconClass: "devicon-docker-plain colored" },
  { name: "CI/CD Pipelines", iconClass: "devicon-githubactions-plain" },
  { name: "Git Version Control", iconClass: "devicon-git-plain colored" },
  { name: "Linux / Bash", iconClass: "devicon-linux-plain colored" },
  {
    name: "Generative AI Integration",
    iconClass: "devicon-tensorflow-original colored",
  },
];

export const projects: Project[] = [
  {
    id: "chess",
    category: "game",
    iconName: "Gamepad2",
    tags: ["JavaScript (ES6+)", "Minimax Algorithm", "DOM Manipulation"],
    name: "Chess AI Engine",
    imageUrl: "/projects/chess.png",
    description:
      "Architected a fully interactive chess engine featuring a custom AI opponent utilizing the Minimax algorithm. Implemented strict move validation, complex game state management, and a responsive UI.",
    liveUrl: "https://vidyadhar1119.github.io/chess-game/",
    githubUrl: "https://github.com/vidyadhar1119/chess-game",
  },
  {
    id: "ecommerce",
    category: "fullstack",
    iconName: "ShoppingCart",
    tags: ["React", "Supabase (PostgreSQL)", "Payment Integration"],
    name: "Multi-Vendor E-Commerce Platform",
    imageUrl: "/projects/zentura.png",
    description:
      "Building a scalable e-commerce architecture. Implementing secure user authentication, relational database schemas with PostgreSQL, asynchronous cart state, and enterprise-grade payment gateway routing.",
    liveUrl: "https://zentura-beta.vercel.app/",
    githubUrl: "https://github.com/vidyadhar1119/Zentura",
  },
  {
    id: "pentest-automation",
    category: "fullstack",
    iconName: "ShieldCheck",
    tags: ["React", "FastAPI (Python)", "Vulnerability Scanning"],
    name: "Automated Pentesting & Reconnaissance Pipeline",
    imageUrl: "/projects/pentest.png",
    description:
      "Architecting an automated security assessment engine. Featuring asynchronous multithreaded scanning modules, SQLModel database isolation, target state validation, and interactive risk-scoring reports.",
    liveUrl: "https://pentest-automation.vercel.app/",
    githubUrl: "https://github.com/vidyadhar1907/Pentest-Automation",
  },
  {
    id: "finance",
    category: "app",
    iconName: "LineChart",
    tags: ["JavaScript", "Data Visualization", "State Management"],
    name: "Financial Analytics Dashboard",
    imageUrl: "/projects/finance.png",
    description:
      "Developed a dynamic financial tracking platform for real-time income and expense monitoring. Integrated interactive data visualization charts and engineered robust client-side storage for seamless data persistence.",
    liveUrl: "https://vidyadhar1119.github.io/finance-tracker/",
    githubUrl: "https://github.com/vidyadhar1119/finance-tracker",
  },
  {
    id: "taskboard",
    category: "app",
    iconName: "KanbanSquare",
    tags: ["Node.js", "Express.js", "RESTful API", "Kanban UI"],
    name: "Full-Stack Task Board",
    imageUrl: "/projects/taskboard.png",
    description:
      "Engineered a full-stack Kanban task management system. Designed a modular Node.js backend to expose RESTful API endpoints, ensuring reliable data persistence and seamless frontend-to-server communication.",
    liveUrl: "https://taskboard-nu-eight.vercel.app/",
    githubUrl: "https://github.com/vidyadhar1119/taskboard",
  },
];

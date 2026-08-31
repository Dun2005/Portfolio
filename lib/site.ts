export const site = {
  name: "Huynh A Dung",
  initials: "HD",
  title: "Software Engineer",
  location: "Ho Chi Minh, Viet Nam",
  tagline:
    "Passionate about Software Engineering and DevOps — building full-stack and containerized systems with clean, reliable code.",
  description:
    "Computer Science junior at HCMUT with hands-on experience in full-stack development, Docker, system-level programming, and serverless cloud architectures.",
  email: "dung.huynh.work@gmail.com",
  url: "https://dun2005.github.io/Portfolio",
  github: "https://github.com/Dun2005",
  linkedin: "https://www.linkedin.com/in/david-huynh-43121a383",
  twitter: "",
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  tech: string[];
};

export type App = {
  name: string;
  description: string;
  link?: string;
};

export type BlogPost = {
  title: string;
  description: string;
  date: string;
  readingTime: string;
};

export const projects: Project[] = [
  {
    name: "Signature & Stamp Verification",
    description:
      "An automated computer vision pipeline to detect and verify signatures and official stamps on legal documents, using YOLOv8 for localization and Siamese networks with metric learning for authenticity verification.",
    tech: ["Python", "PyTorch", "YOLOv8", "OpenCV"],
    github: "https://github.com/kentdoan/signature-stamp-verification",
    featured: true,
  },
  {
    name: "Health Center Web",
    description:
      "A web-based system for managing health center operations — patient registration, appointment scheduling, and medical record tracking. Built with a Node.js + MySQL backend and a ReactJS + Bootstrap frontend.",
    tech: ["Node.js", "React", "MySQL", "Bootstrap"],
    github: "https://github.com/Dun2005/health-center-web",
    featured: true,
  },
  {
    name: "Operating System Simulation",
    description:
      "A simplified OS kernel simulator featuring process scheduling, paging-based virtual memory, and system call management, with CPU scheduling (MLQ, RR), syscall handling, and memory swapping.",
    tech: ["C", "POSIX Threads", "Linux", "Virtual Memory"],
    github: "https://github.com/Dun2005/Simple-OS",
    featured: true,
  },
  {
    name: "LLMs from Scratch",
    description:
      "Hands-on notebooks building large language models from the ground up, covering the fundamentals of transformers and training.",
    tech: ["Python", "Jupyter", "PyTorch"],
    github: "https://github.com/Dun2005/LLMs-from-scratch",
  },
  {
    name: "Investment Fund Stock List",
    description:
      "A tracker for investment funds and stock holdings, keeping an eye on positions and fund performance.",
    tech: ["JavaScript", "Node.js"],
    github: "https://github.com/Dun2005/Investment-Fund-Stock-List",
  },
  {
    name: "Travel Agent",
    description:
      "A travel planning agent that helps build itineraries and recommendations for trips.",
    tech: ["TypeScript", "Node.js", "AI"],
    github: "https://github.com/Dun2005/travel-agent",
  },
];

export const experience: Experience[] = [
  {
    role: "Intern Software Engineer",
    company: "Techlab Corporation",
    location: "Ho Chi Minh, Viet Nam",
    period: "Jun 2026 — Aug 2026",
    description:
      "Developed and maintained features for BlackCurrant, an internal penetration testing management platform, using .NET 8, Vue 3, and PostgreSQL. Designed and implemented the Badge Award feature, refactored modules, extended RESTful APIs, and resolved critical bugs while using AI coding agents to accelerate onboarding and testing.",
    tech: [".NET 8", "Vue 3", "PostgreSQL", "REST API"],
  },
  {
    role: "Computer Science Student",
    company: "Ho Chi Minh City University of Technology",
    location: "Ho Chi Minh, Viet Nam",
    period: "2023 — Present",
    description:
      "Junior studying Computer Science with a focus on software engineering and DevOps. GPA 3.4/4.",
    tech: ["C++", "Python", "JavaScript", "Docker"],
  },
];

export const apps: App[] = [
  {
    name: "Minecraft Dashboard",
    description:
      "A simple dashboard for monitoring a Minecraft server's status and activity.",
    link: "https://github.com/Dun2005/minecraft-simple-dashboard",
  },
  {
    name: "Telegram Menu Bot",
    description:
      "A Telegram bot that serves a menu-driven interface for automating quick actions.",
    link: "https://github.com/Dun2005/Telegram-menu-bot",
  },
  {
    name: "Todo App",
    description:
      "A lightweight to-do list app for tracking tasks and staying organised.",
    link: "https://github.com/Dun2005/todo-app",
  },
  {
    name: "Tic-Tac-Toe",
    description:
      "A classic Tic-Tac-Toe game with a clean, responsive interface.",
    link: "https://github.com/Dun2005/Tic-Tac-Toe",
  },
];

export const blogPosts: BlogPost[] = [];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/apps", label: "Apps" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

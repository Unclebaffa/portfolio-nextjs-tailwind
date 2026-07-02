export interface NavLink {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level?: "Beginner" | "Intermediate" | "Advanced" | "Expert";
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubLink?: string;
  liveLink?: string;
}

// 1. Navigation Links for Scroll Sections
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// 2. Strongly Typed Skills Grouped by Category
export const SKILLS: SkillCategory[] = [
  {
    category: "Frontend Development",
    skills: [
      { name: "React / Next.js", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "HTML5 / CSS3", level: "Expert" },
      { name: "Framer Motion", level: "Advanced" },
      { name: "Redux / Zustand", level: "Advanced" },
    ],
  },
  {
    category: "Backend & Systems Architecture",
    skills: [
      { name: "Node.js / Express", level: "Expert" },
      { name: "PostgreSQL / Prisma", level: "Expert" },
      { name: "MongoDB / Mongoose", level: "Advanced" },
      { name: "GraphQL / REST APIs", level: "Expert" },
      { name: "Docker", level: "Advanced" },
      { name: "Redis Caching", level: "Advanced" },
    ],
  },
  {
    category: "Tools & Analytics",
    skills: [
      { name: "Git / GitHub Actions", level: "Expert" },
      { name: "AWS (S3 / EC2)", level: "Advanced" },
      { name: "Jest / Cypress", level: "Advanced" },
      { name: "CI / CD Pipelines", level: "Advanced" },
      { name: "Vercel / Netlify", level: "Expert" },
      { name: "System Design", level: "Advanced" },
    ],
  },
];

// 3. Strongly Typed Projects Array
export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "ScaleStore (Distributed Key-Value Engine)",
    description: "A high-performance distributed key-value storage engine featuring Raft consensus replication, WAL (Write-Ahead Logging), and custom LSM-tree storage structures to achieve high write throughput and zero-downtime failover.",
    technologies: ["Node.js", "TypeScript", "gRPC", "Docker", "Jest", "Protobuf"],
    githubLink: "https://github.com/alhassan/scalestore",
    liveLink: undefined, // Backend system architecture, no live web demo
  },
  {
    id: "project-2",
    title: "Next.js Core Framework Contributions",
    description: "Active open-source contributor to Next.js, focusing on improving Turbopack compilation times and resolving issues related to server component cache serialization under the App Router.",
    technologies: ["Rust", "TypeScript", "Next.js", "Git", "SWC"],
    githubLink: "https://github.com/vercel/next.js",
    liveLink: "https://nextjs.org",
  },
  {
    id: "project-3",
    title: "DevSpace Collaboration Hub",
    description: "A real-time developer portfolio builder and project matching platform. Uses WebSockets for real-time chat, features Kanban boards, and integrates with the GitHub API for automatic repository statistics.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Socket.io"],
    githubLink: "https://github.com/alhassan/devspace",
    liveLink: "https://devspace-demo.vercel.app",
  },
];

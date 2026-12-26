import resumeAsset from "@/assets/resume.pdf.asset.json";

// All of the portfolio's content. Values that are null are details Radhik has not
// supplied yet; the page shows a clear "to be added" state for them instead of made-up data.

export const profile = {
  name: "Radhik Sapalapalli",
  firstName: "Radhik",
  initials: "RS",
  subtitle: "Computer Science Engineering Student | Java Developer | Aspiring Software Engineer",
  roles: ["Java Developer", "Programmer", "Problem Solver"],
  email: "radhik060@gmail.com" as string | null,
  resumeUrl: resumeAsset.url as string | null,
  resumeFileName: "Radhik-Sapalapalli-Resume.pdf",
} as const;

export const links = {
  github: "https://github.com/Radhik5v3",
  linkedin: "https://linkedin.com/in/radhik-s",
  leetcode: "https://leetcode.com/u/Radhik060/",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
] as const;

export type SkillKey = "java" | "c" | "html" | "css" | "sql";

export const skills: { key: SkillKey; name: string; kind: string; note: string }[] = [
  {
    key: "java",
    name: "Java",
    kind: "Core language",
    note: "Object-oriented programming and application logic.",
  },
  {
    key: "c",
    name: "C",
    kind: "Programming",
    note: "Procedural programming and console applications.",
  },
  {
    key: "html",
    name: "HTML",
    kind: "Web",
    note: "Semantic structure for clean, accessible pages.",
  },
  {
    key: "css",
    name: "CSS",
    kind: "Web",
    note: "Layouts and styling for responsive interfaces.",
  },
  {
    key: "sql",
    name: "SQL",
    kind: "Database",
    note: "Querying and managing relational data.",
  },
];

export const projects: {
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
  repoUrl: string | null;
}[] = [
  {
    // Description from Radhik's résumé; the technologies used are not stated there.
    title: "Vision X",
    description:
      "An AI-powered website that delivers intelligent solutions and insights to its users.",
    tags: ["AI", "Website"],
    featured: true,
    repoUrl: null,
  },
  {
    title: "Employee Management System",
    description:
      "A web application for keeping employee records organised in one place — adding, viewing, updating and removing entries through a clean browser interface backed by Java.",
    tags: ["Java", "HTML", "CSS", "JavaScript"],
    featured: true,
    repoUrl: null,
  },
  {
    title: "Smart ATM",
    description:
      "A console simulation of an ATM that walks through everyday banking steps such as checking a balance, depositing and withdrawing cash.",
    tags: ["C"],
    repoUrl: null,
  },
  {
    title: "Hand Cricket",
    description:
      "The classic hand cricket game for the terminal: bat and bowl against the computer and chase down the target.",
    tags: ["C"],
    repoUrl: null,
  },
  {
    title: "Rock Paper Scissors",
    description:
      "A quick command-line take on rock paper scissors, played against randomised computer moves.",
    tags: ["C"],
    repoUrl: null,
  },
  {
    title: "Calculator",
    description:
      "A menu-driven calculator that handles the core arithmetic operations from the command line.",
    tags: ["C"],
    repoUrl: null,
  },
];

// Taken from Radhik's résumé.
export const education: {
  degree: string;
  field?: string;
  institute: string;
  city: string;
  years: string;
  score: string;
  current?: boolean;
}[] = [
  {
    degree: "B.Tech",
    field: "Computer Science and Engineering",
    institute: "Srinivasa Ramanujan Institute of Technology",
    city: "Anantapur",
    years: "2024 – 2028",
    score: "CGPA 8.5 / 10",
    current: true,
  },
  {
    degree: "Intermediate (MPC)",
    institute: "Ravindra Bharathi Junior College",
    city: "Nellore",
    years: "2022 – 2024",
    score: "CGPA 8.99 / 10",
  },
  {
    degree: "SSC (10th)",
    institute: "ZPPHS Government High School",
    city: "Chembedu",
    years: "2021 – 2022",
    score: "CGPA 7.34 / 10",
  },
];

export const certifications: { title: string; issuer: string; kind: string }[] = [
  { title: "Code Clash", issuer: "Coding contest", kind: "Contest" },
  { title: "Infosys Certification", issuer: "Infosys", kind: "Certification" },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata · Forage",
    kind: "Job simulation",
  },
];

import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import cyberlabScreen from "../../../../public/cyberlab-screen.svg";
import sekopsScreen from "../../../../public/sekops-screen.png";
import dreebz from "../../../../public/dreebz.png";
import harx from "../../../../public/harx-1.png";
import animo from "../../../../public/animo-1.png";
import getmanagerScreen from "../../../../public/getmanager-screen.png";
import { FaAngular } from "react-icons/fa";
import agriflowThumb from "../../../../public/case-studies/agriflow/thumb.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
    url: "/#home",
    linkActive: true,
  },
  {
    name: "About",
    hash: "#about",
    linkActive: true,
    url: "/#about",
  },
  {
    name: "Projects",
    hash: "#projects",
    linkActive: true,
    url: "/#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
    linkActive: true,
    url: "/#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
    linkActive: true,
    url: "/#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
    linkActive: true,
    url: "/#contact",
  },
  {
    name: "Case studies",
    hash: "#case-studies",
    linkActive: true,
    url: "/case-studies/",
  },
] as const;

// Static case studies served from public/case-studies/<slug>/ (newest first).
export const caseStudiesData = [
  {
    slug: "agriflow",
    title:
      "AgriFlow: a multi-tenant ERP/CRM for agricultural organizations, built as microservices",
    summary:
      "How I built the foundation of AgriFlow: a multi-tenant ERP/CRM for agricultural organizations as Spring Boot microservices, with one database per service and Keycloak, a Kafka event layer designed but not built yet, and 18 ADRs.",
    timeline: "In progress",
    role: "Solo, personal project",
    tags: ["Microservices", "Spring Boot", "Keycloak", "Architecture"],
    thumbnail: "/case-studies/agriflow/thumb.png",
  },
  {
    slug: "regrag",
    title: "RegRAG: cited answers from ADGM financial regulation",
    summary:
      "How I built RegRAG: question answering over 40 ADGM rulebooks with exact passage citations, refusals, a LangGraph pipeline on Gemini, and an evaluation on the ObliQA dataset's own labels.",
    timeline: "Nov 2026",
    role: "Solo, open-source",
    tags: ["RAG", "BM25", "LangGraph", "Evaluation"],
    thumbnail: "/case-studies/regrag/thumb.png",
  },
  {
    slug: "dojo-wizard-rag",
    title: "Dojo Wizard: a guarded, read-only RAG assistant for SecDojo",
    summary:
      "How I designed and shipped Dojo Wizard, SecDojo's in-app AI assistant: custom RAG on Qdrant, Gemini function calling, SSE streaming and five layers of guardrails.",
    timeline: "Nov 2025 – Jan 2026",
    role: "Lead AI Engineer",
    tags: ["RAG", "Qdrant", "Gemini", "Guardrails"],
    thumbnail: "/case-studies/dojo-wizard-rag/thumb.png",
  },
  {
    slug: "dojo-lab-wizard-agent",
    title:
      "Dojo Lab Wizard: an AI agent that picks the right labs from the database",
    summary:
      "How I built Dojo Lab Wizard end to end for SecDojo: a drop-in front-end sidebar, a Laravel gateway and a Gemini function-calling agent that resolves every catalog dimension, guarded by a tool gateway and evaluated against SQL ground truth.",
    timeline: "Dec 2025 – Jan 2026",
    role: "Feature owner",
    tags: ["AI agents", "Function calling", "Tool security", "Evaluation"],
    thumbnail: "/case-studies/dojo-lab-wizard-agent/thumb.png",
  },
  {
    slug: "dojo-hints",
    title: "Dojo Hints: AI hints that unblock learners without spoiling the lab",
    summary:
      "How I built Dojo Hints for SecDojo: instructor-reviewed hints delivered one at a time by an AI mentor, scoped to the learner's lab instance and guarded against spoilers in both directions.",
    timeline: "Dec 2025 – Jan 2026",
    role: "Feature owner",
    tags: ["LLM guardrails", "Celery", "Evaluation"],
    thumbnail: "/case-studies/dojo-hints/thumb.png",
  },
  {
    slug: "intelligent-pathways",
    title:
      "Intelligent Pathways: training paths built only from MITRE ATT&CK and NIST NICE",
    summary:
      "How I built Intelligent Pathways for SecDojo: a manager describes a training goal, Gemini maps it to MITRE and NIST NICE IDs, and only the courses and labs mapped to those IDs are ranked into a pathway, behind three validation gates.",
    timeline: "Sep – Nov 2025",
    role: "Feature owner",
    tags: ["Structured output", "Recommenders", "Guardrails"],
    thumbnail: "/case-studies/intelligent-pathways/thumb.png",
  },
] as const;

export const experiencesData = [
  {
    title: "AI Engineer — SecDojo",
    location: "Casablanca, Morocco",
    description: [
      "Created a semantic search index from cybersecurity labs and technical documentation, generating OpenAI embeddings and indexing them with metadata in Qdrant (a vector database) to feed a custom RAG (Retrieval-Augmented Generation) pipeline that gives AI assistants the right context.",
      "Built an autonomous agent with Gemini and function calling, connected to business APIs, to recommend labs (hands-on cybersecurity exercises), give contextual hints and guide users through their learning journey.",
      "Designed Intelligent Pathways for B2B clients: Gemini maps a training goal to MITRE ATT&CK and NIST NICE, and only the courses and labs mapped to those frameworks are proposed in an editable pathway. Recommendation precision rose from 32% to 93%.",
      "Built an AI output review pipeline with human validation using Python and LangGraph: the workflow analyses labs and their write-ups (technical documentation) to suggest mappings to MITRE ATT&CK (adversary techniques) and NIST NICE (cybersecurity roles and skills), and lab authors review, correct and approve each mapping before it is saved in the back office.",
      "Developed the Python/FastAPI AI backend for Cyberlab and Cyberlearn: OpenAI and Google GenAI integration, chat and file-upload APIs, conversation history, structured outputs and SSE streaming, with Redis caching of the most requested data to reduce database load.",
      "Orchestrated long-running AI and back-office jobs with n8n and Celery/RabbitMQ: workflows calling business APIs, separate queues by workload, task tracking, automatic retries and results delivered through APIs and SSE.",
      "Developed Sekops (sekops.com) with NestJS and Next.js, orchestrating security scanners in parallel with BullMQ/Redis from repository cloning to vulnerability tracking by commit, and set up GitLab CI/CD pipelines (tests, static analysis, vulnerable-dependency checks) that block non-compliant deployments.",
      "Led the rewrite of the events module from PHP (Laravel) to Go to handle thousands of concurrent connections (2,000 to 10,000 users) during live cybersecurity competitions, significantly improving API latency and reducing server load.",
    ],
    icon: React.createElement(CgWorkAlt),
    date: "Jan 2024 – Present",
  },
  {
    title: "MSc Data Science & Artificial Intelligence Engineering — Université Sidi Mohamed Ben Abdellah",
    location: "Fès, Morocco",
    description: "Master's degree in data science and artificial intelligence engineering, in progress.",
    icon: React.createElement(LuGraduationCap),
    date: "2026 – Present",
  },
  {
    title: "Software Engineer — Sekera",
    location: "Casablanca, Morocco",
    description:
      "Led the front-end architecture of SecDojo's three SaaS platforms (Cyberlab, Cyberlearn, CyberAwareness) in Angular and TypeScript, from design to production. Implemented single sign-on (SSO) on the back end with Keycloak (OAuth2 / OpenID Connect). Built SecDojo's internal back-office in Angular across several platform releases, integrated the front-end design system, split work through the GitLab kanban, reviewed the team's contributions and built responsive landing pages with the UI/UX team.",
    icon: React.createElement(FaAngular),
    date: "Feb 2023 – Jan 2024",
  },
  {
    title: "Full-Stack Developer — Digital Partnership",
    location: "Casablanca, Morocco",
    description:
      "Contributed to Harx.ai, a platform connecting traders and companies to sell services and products (React and Material UI front end, commission system on sales). Built management interfaces and back-offices in React with AG Grid for complex data grids, a Node.js (NestJS) business back-office and an SEO audit platform in React and NestJS. Part of the 3-developer team that fully rebuilt GetManager (getmanager.ma), a B2B SaaS ERP in Node.js (NestJS) and React covering HR, accounting, inventory, sales and project management, used by 280+ companies and 1,000 users.",
    icon: React.createElement(CgWorkAlt),
    date: "Aug 2021 – Jan 2023",
  },
  {
    title: "BSc Computer Science — FSTM",
    location: "Mohammedia, Morocco",
    description:
      "Bachelor's in Computer Science (Informatique, Réseaux, Multimédia) covering networking, web development, project management and cybersecurity fundamentals.",
    icon: React.createElement(LuGraduationCap),
    date: "2018 – 2021",
  },
  {
    title: "Intern Developer — Digital Partnership",
    location: "Casablanca, Morocco",
    description:
      "Built user interfaces for Burger King's internal customer service platform, implemented RESTful APIs in Node.js (NestJS) and migrated jQuery applications to React.",
    icon: React.createElement(LuGraduationCap),
    date: "Jul 2020 – Nov 2020",
  },
] as const;

export const projectsData = [
  {
    title: "AgriFlow ERP (in progress)",
    description:
      "Personal project, in progress: the foundation of a multi-tenant ERP/CRM for agricultural organizations as Java 21 / Spring Boot microservices. API gateway, Organization, Farm and CRM services, one PostgreSQL database per service, Keycloak (OAuth2 / OIDC). A Kafka broker is configured and a 12-event catalog is designed; producers and consumers are still to be implemented.",
    tags: ["Java 21", "Spring Boot", "Microservices", "Keycloak", "PostgreSQL", "Kafka (broker only)", "Docker Compose", "Vue 3"],
    imageUrl: agriflowThumb,
    projectUrl: "/case-studies/agriflow/",
    githubUrl: "https://github.com/Rachid09/agriflow",
  },
  {
    title: "SecDojo",
    description:
      "Developed AI services and front-end features for Cyberlab, Cyberlearn and CyberAwareness, combining Python/FastAPI, OpenAI and Gemini integrations, Qdrant-based semantic indexing and AI-assisted back-office workflows with Angular and TypeScript interfaces and Keycloak single sign-on.",
    tags: ["Python", "FastAPI", "Angular", "TypeScript", "OpenAI", "Gemini", "Qdrant", "LangGraph", "n8n", "Keycloak"],
    imageUrl: cyberlabScreen,
    projectUrl: "https://sec-dojo.com",
  },
  {
    title: "Sekops",
    description:
      "Built an application security platform with a NestJS backend and Next.js interface, coordinating security scanners through BullMQ and Redis to detect vulnerabilities and track findings by repository commit.",
    tags: ["NestJS", "Next.js", "BullMQ", "Redis", "PostgreSQL", "Docker", "OWASP", "Semgrep"],
    imageUrl: sekopsScreen,
    projectUrl: "https://sekops.com",
  },
  {
    title: "Harx.ai",
    description:
      "Platform connecting traders and companies to sell services and products. Built the interface in React and Material UI, including a commission system on sales.",
    tags: ["React", "Material UI", "Node.js"],
    imageUrl: harx,
    projectUrl: "https://harx.ai",
  },
  {
    title: "Dreebz",
    description:
      "Contributed to the development of the Dreebz landing page, presenting a platform that uses AI to answer user questions and connects users with qualified experts.",
    tags: ["HTML", "CSS", "Javascript", "PHP", "Laravel"],
    imageUrl: dreebz,
    projectUrl: "https://dreebz.com",
  },
  {
    title: "Animo.ma",
    description:
      "Contributed to building Animo.ma, a platform connecting people who want to buy, sell or adopt pets.",
    tags: ["HTML", "CSS", "Scss", "Javascript", "Laravel", "Livewire"],
    imageUrl: animo,
    projectUrl: "https://animo.ma",
  },
  {
    title: "GetManager",
    description:
      "Contributed to the complete rebuild of GetManager (getmanager.ma) in a team of 3 developers: a B2B SaaS ERP in Node.js (NestJS) and React covering HR, accounting, inventory, sales operations and project and task management, used by 280+ companies and 1,000 users.",
    tags: ["Node.js", "NestJS", "React", "REST APIs"],
    imageUrl: getmanagerScreen,
    projectUrl: "https://getmanager.ma",
  },
] as const;

export const skillsData = [
  { group: "AI / GenAI", skills: ["OpenAI API", "Google GenAI / Gemini", "LLM integration", "RAG", "Embeddings", "Vector stores", "Qdrant", "LangChain", "LangGraph", "Langfuse", "AI agents", "Function calling / tool calling", "Model Context Protocol (MCP)", "Pandas", "Scikit-learn"] },
  { group: "Backend", skills: ["Python", "FastAPI", "Node.js", "NestJS", "Express.js", "REST APIs", "GraphQL", "SSE", "Celery", "RabbitMQ", "BullMQ", "Redis (caching)", "TypeORM", "Prisma", "Passport.js / JWT", "Keycloak (OAuth2 / OIDC, SSO)", "Java (Spring Boot)", "Microservices architecture", "Apache Kafka", "gRPC"] },
  { group: "Frontend", skills: ["Angular", "Angular Router", "Reactive Forms", "RxJS", "NgRx", "React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "React Query / TanStack Query", "shadcn/ui", "Radix UI", "Framer Motion", "Tailwind CSS", "Sass/SCSS", "HTML5", "CSS3"] },
  { group: "Databases and search", skills: ["PostgreSQL", "pgvector", "MySQL", "MongoDB", "Supabase", "Redis", "Qdrant", "Elasticsearch", "Algolia"] },
  { group: "Automation, DevOps and cloud", skills: ["n8n", "Docker", "Docker Compose", "Git", "GitLab CI/CD", "Terraform", "Maven", "Unix/Linux", "AWS", "Microsoft Azure"] },
  { group: "Testing and quality", skills: ["Vitest", "Playwright", "Cypress", "SonarQube"] },
  { group: "Additional", skills: ["Go", "Java", "Spring Boot", "PHP", "Laravel", "Vue.js"] },
/*
  "Go",
  "Java",
  "Spring Boot",
  "Python",
  "FastAPI",
  "NestJS",
  "Node.js",
  "PHP",
  "Laravel",
  "Next.js",
  "React",
  "Vue.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "SCSS",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "Qdrant",
  "OpenAI API",
  "Google Gemini",
  "RAG Pipelines",
  "MCP",
  "LLM Agents",
  "Docker",
  "GitLab CI/CD",
  "AWS",
  "Git",
  "Linux",
*/
] as const;

import type {
  Experience,
  NavItem,
  OtherProject,
  Profile,
  Project,
  SkillGroup,
} from "../types";

export const PROFILE: Profile = {
  name: "Lohith Kola",
  callsign: "LK-06",
  role: "Computer Science Undergraduate · IIIT Hyderabad",
  location: "Hyderabad, India",
  taglines: [
    "Full-stack development.",
    "Applied machine learning.",
    "AI systems & edge inference.",
    "Prototype → working product.",
  ],
  bio: "I'm a CSE student at IIIT Hyderabad who likes building useful software end-to-end. My work spans full-stack web apps, backend systems, applied machine learning, Android development, and AI benchmarking. I'm especially interested in reliable, user-facing systems that connect strong technical implementation with practical impact.",
};

export const SKILLS: SkillGroup[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { group: "Backend", items: ["FastAPI", "Node.js", "PostgreSQL", "Supabase"] },
  { group: "ML / AI", items: ["PyTorch", "Computer Vision", "RAG", "Edge AI"] },
  { group: "Systems", items: ["C", "Python", "Android", "PHP / MySQL"] },
];

export const EXPERIENCE: Experience[] = [
  {
    company: "HELIXAR",
    role: "Software Development Intern",
    period: "Jan 2026 — May 2026",
    blurb:
      "Worked on myPAL, a web-first patient-owned health record and recovery platform for orthopedic care workflows. Contributed across frontend, backend, authentication, database integration, role-based access, secure sharing, patient dashboards, caregiver/provider flows, and healthcare guidance modules.",
    tags: ["Next.js", "Supabase", "Auth", "Healthcare"],
    coord: "M-001",
  },
  {
    company: "IIIT Hyderabad",
    role: "Student Developer",
    period: "Nov 2025 — Jan 2026",
    blurb:
      "Designed and implemented a post-stay feedback module for a guesthouse booking system using PHP and MySQL. Built backend-driven eligibility checks to prevent duplicate submissions and maintain data integrity.",
    tags: ["PHP", "MySQL", "Backend"],
    coord: "M-002",
  },
  {
    company: "Smart City Living Lab @ IIIT-H",
    role: "Software Development Intern",
    period: "Jan 2025 — May 2025",
    blurb:
      "Developed Android features for real-time environmental monitoring using REST APIs and sensor data. Built data visualization modules and custom home-screen widgets for live environmental metrics.",
    tags: ["Android", "REST", "Sensors", "Visualization"],
    coord: "M-003",
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    name: "myPAL",
    label: "Healthcare · Full-stack",
    desc: "Web-first patient health record & recovery platform — document uploads, vitals, wellness logs, medications, caregiver/provider access, secure sharing, emergency views.",
    tags: ["Next.js", "Supabase", "Auth"],
    links: [{ label: "Private", href: null }],
    classified: true,
  },
  {
    name: "ShotIQ",
    label: "Applied ML · Sports analytics",
    desc: "ML-powered NBA analytics platform predicting shot success probability across 3.6M+ shots over 18 seasons, with player analytics and interactive shot charts.",
    tags: ["PyTorch", "Next.js", "Vercel"],
    links: [
      { label: "GitHub", href: "https://github.com/lohithkola06/ShotIQ" },
      { label: "Live", href: "https://shot-iq.vercel.app" },
    ],
  },
  {
    name: "The Lazy Artist",
    label: "Computer vision · Interpretability",
    desc: "Studied shortcut learning in CNNs using biased Colored-MNIST, Grad-CAM interpretability, debiasing interventions, and adversarial attacks.",
    tags: ["PyTorch", "Grad-CAM", "Adversarial"],
    links: [
      { label: "GitHub", href: "https://github.com/lohithkola06/The-Lazy-Artist" },
    ],
  },
  {
    name: "SLM Sustainability Benchmarking",
    label: "Edge AI · QIDK",
    desc: "Edge AI benchmarking framework for evaluating small language models on QA, summarization, and RAG workloads — accuracy, latency, energy, and emissions metrics.",
    tags: ["Edge AI", "RAG", "Benchmarks"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/StatewideOwl3/slm-benchmarking-qidk",
      },
    ],
  },
  {
    name: "Graph Centrality Dashboard",
    label: "Algorithms · Python",
    desc: "Implementing and benchmarking exact and sampling-based betweenness centrality algorithms — Brandes and approximate source sampling methods.",
    tags: ["Python", "Algorithms", "Graphs"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/lohithkola06/Graph-Centrality-Measures-Dashboard",
      },
    ],
  },
  {
    name: "Felicity",
    label: "Full-stack · Events",
    desc: "Event management platform — participant registration, merchandise sales, hackathon teams, real-time chat, QR attendance, feedback, admin controls.",
    tags: ["Full-stack", "Realtime", "QR"],
    links: [{ label: "GitHub", href: "https://github.com/lohithkola06/felicity" }],
  },
  {
    name: "Docs++",
    label: "Systems · Distributed",
    desc: "C-based distributed file management system — Name Server, Storage Servers, TCP communication, file permissions, metadata routing, locking, and replication.",
    tags: ["C", "TCP", "Distributed"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/lohithkola06/distributed-file-system",
      },
    ],
  },
  {
    name: "C-Shark",
    label: "Systems · Networking",
    desc: "libpcap-based C packet sniffer — live capture, protocol filters, session storage, deep inspect mode, per-layer hex and ASCII packet dumps.",
    tags: ["C", "libpcap", "Networking"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/lohithkola06/c-shark-packet-analyzer",
      },
    ],
  },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    name: "Guesthouse Feedback Module",
    desc: "PHP/MySQL post-stay feedback with eligibility checks and admin review.",
    href: "https://github.com/lohithkola06/guesthouse-system-feedback-module",
  },
  {
    name: "C-Shell",
    desc: "Custom Unix-like shell in C with lexer, parser, fork/exec/wait.",
    href: "https://github.com/lohithkola06/c-shell",
  },
  {
    name: "Smart Parking Dashboard",
    desc: "Interactive parking dashboard with real-time slots, charts, dark mode.",
    href: "https://github.com/lohithkola06/smart-parking-dashboard.io",
  },
  {
    name: "Stira",
    desc: "AI-powered browser extension prototype for distraction-blocking.",
    href: "https://github.com/lohithkola06/Stira",
  },
  {
    name: "xv6 Paging",
    desc: "OS project on low-level paging and memory management in xv6.",
    href: "https://github.com/lohithkola06/xv6-paging",
  },
];

export const NAV: NavItem[] = [
  { id: "entry", code: "00", label: "ENTRY POINT", title: "Hero" },
  { id: "about", code: "01", label: "PILOT DOSSIER", title: "About" },
  { id: "experience", code: "02", label: "MISSION LOG", title: "Experience" },
  { id: "projects", code: "03", label: "FLEET ARCHIVE", title: "Projects" },
  { id: "resume", code: "04", label: "SERVICE RECORD", title: "Resume" },
  { id: "contact", code: "05", label: "OPEN CHANNEL", title: "Contact" },
];

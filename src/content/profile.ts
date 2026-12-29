import projectsData from "./projects.json";

export interface SocialLink {
  label: string;
  url: string;
  handle?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  category: "Full-Stack" | "Machine Learning" | "Web Systems" | "Open Source" | string;
  role: string;
  problem: string;
  outcome: string;
  description: string;
  highlights: string[];
  technologies: string[];
  images: ProjectImage[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  placeholder?: boolean;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: "Work" | "Research" | "Leadership" | "Open Source" | "Projects & Open Source";
  summary: string;
  bullets: string[];
  placeholder?: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  notes?: string;
  location?: string;
  placeholder?: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
  placeholder?: boolean;
}

export interface Achievement {
  title: string;
  description: string;
  year: string;
  url?: string;
  placeholder?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Metric {
  value: string;
  label: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
  relationship: string;
  linkedinUrl?: string;
  placeholder?: boolean;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  url?: string;
  platform?: string;
  placeholder?: boolean;
}

export interface Profile {
  personal: {
    name: string;
    domain: string;
    primaryRole: string;
    heroEyebrowRole: string;
    heroSubline: string;
    heroFocusItems: string[];
    subRoles: string[];
    location: string;
    status: {
      availableForWork: boolean;
      statusText: string;
    };
    bioShort: string;
    bioLong: string[];
    statement: string;
    currently: string[];
    photo?: string;
  };
  contact: {
    email: string;
    calendarUrl?: string;
    resumeUrl: string;
    locationTimezone: string;
  };
  socials: Record<string, SocialLink>;
  metrics: Metric[];
  skills: SkillCategory[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  articles: Article[];
}

export const profileData: Profile = {
  personal: {
    name: "Somya Moonat",
    domain: "somyamoonat.tech",
    primaryRole: "Full-Stack Developer & ML Engineer",
    heroEyebrowRole: "CS UNDERGRAD · FULL-STACK & ML SYSTEMS",
    heroSubline:
      "Building real-time sign-to-voice web tools, full-stack applications, and interactive browser projects.",
    heroFocusItems: [
      "Full-Stack Web Development",
      "Machine Learning Systems",
      "API & Backend Engineering",
    ],
    subRoles: [
      "Full-Stack Web Development",
      "Machine Learning Systems",
      "API & Backend Engineering",
    ],
    location: "Bengaluru, Karnataka (IST, UTC+5:30)",
    status: {
      availableForWork: true,
      statusText: "1st-Year B.Tech CS (AI & ML) • Open to internships & collabs",
    },
    bioShort:
      "Building full-stack web apps, real-time browser tools, and applied machine learning projects.",
    bioLong: [
      "I build practical software across the web stack—from full-stack apps with Next.js and TypeScript to browser-based computer vision tools that run directly on your device.",
      "I prefer straightforward code over unnecessary abstractions: readable interfaces, clear data models, and shipping projects I can actually test and share.",
    ],
    statement:
      "Building full-stack web apps, real-time browser tools, and applied machine learning projects.",
    currently: [
      "Refining browser-based computer vision and speech synthesis tools with JavaScript and MediaPipe",
      "Shipping full-stack web apps with Next.js, React, TypeScript, and Supabase / PostgreSQL",
      "Open to software and ML internships, hackathons, and open-source collaborations",
    ],
    photo: "/portrait.webp",
  },

  contact: {
    email: "somyamoonat22@gmail.com",
    calendarUrl: undefined, // Optional booking link (e.g. "https://cal.com/somyamoonat")
    resumeUrl: "/resume.pdf",
    locationTimezone: "Bengaluru, KA (IST, UTC+5:30) • Open to remote worldwide",
  },

  socials: {
    github: {
      label: "GitHub",
      url: "https://github.com/somyamoonat",
      handle: "@somyamoonat",
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/somya-moonat-041bb4421",
      handle: "in/somya-moonat-041bb4421",
    },
    x: {
      label: "X (Twitter)",
      url: "https://x.com/somyamoonat",
      handle: "@somyamoonat",
    },
    leetcode: {
      label: "LeetCode",
      url: "https://leetcode.com/u/somya_moonat/",
      handle: "somya_moonat",
    },
    codechef: {
      label: "CodeChef",
      url: "https://www.codechef.com/users/somya_moonat",
      handle: "somya_moonat",
    },
    codeforces: {
      label: "Codeforces",
      url: "https://codeforces.com/profile/somyamoonat22",
      handle: "somyamoonat22",
    },
    email: {
      label: "Direct Email",
      url: "mailto:somyamoonat22@gmail.com",
      handle: "somyamoonat22@gmail.com",
    },
  },

  metrics: [
    {
      value: "1,000+",
      label: "Spatial Images Labeled",
      description: "Custom dataset curated with bounding box and semantic masks for object detection models.",
    },
    {
      value: "12%",
      label: "Accuracy Gain Measured",
      description: "Measured improvement in model validation precision by eliminating spatial label noise.",
    },
    {
      value: "~12ms",
      label: "Real-Time Inference Latency",
      description: "On-device hand-landmark tracking and gesture classification running locally in the browser.",
    },
  ],

  skills: [
    {
      category: "Languages & Systems",
      skills: [
        "TypeScript",
        "JavaScript",
        "Python",
        "GDScript",
        "SQL",
        "HTML5 / CSS3",
        "Git & GitHub",
      ],
    },
    {
      category: "Full-Stack Web",
      skills: [
        "Next.js 15",
        "React",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma ORM",
        "NextAuth.js v5",
        "Zustand",
        "REST APIs & Webhooks",
      ],
    },
    {
      category: "AI / ML & Vision",
      skills: [
        "OpenCV",
        "NumPy",
        "Pandas",
        "WebAssembly / WebGL",
        "Data Labeling & QA Auditing",
        "Bounding Box / Polygon Annotation",
        "YOLO / JSON Dataset Curation",
      ],
    },
    {
      category: "Architecture & Tools",
      skills: [
        "Godot 4 Engine",
        "On-Device Inference",
        "Web Speech Synthesis",
        "Payment Integrations (Razorpay)",
      ],
    },
  ],

  projects: projectsData as Project[],

  experience: [
    {
      role: "Full-Stack & Applied ML Builder",
      organization: "Independent Development & Open Source",
      period: "2026 — Present",
      location: "Bengaluru, KA",
      type: "Projects & Open Source",
      summary:
        "Designing, building, and shipping browser-based computer vision tools, full-stack web apps, and interactive browser projects alongside my coursework.",
      bullets: [
        "Built Sign-to-Voice, a browser-based ASL interpreter using JavaScript, MediaPipe hand-landmark tracking, and the Web Speech API with ~12ms real-time inference latency.",
        "Built Campus Lost & Found Portal with React, TypeScript, and Supabase so students can report, search, and claim misplaced items across campus.",
        "Developed The Crochet Diaryy, a full-stack e-commerce site using Next.js 15 App Router, Prisma ORM, PostgreSQL, NextAuth.js v5, and Razorpay checkout.",
        "Built Lunexa in JavaScript to connect school students with college mentors for live 1:1 sessions, batch classes, and doubt solving.",
      ],
      placeholder: false,
    },
  ],

  education: [
    {
      institution: "Bosscoder School of Technology (Partnered with S-VYASA)",
      degree: "Bachelor of Technology (B.Tech) - Computer Science (AI & Machine Learning)",
      period: "Aug 2026 — 2030 (1st Year)",
      location: "Bengaluru, KA",
      notes:
        "Relevant Coursework: Data Structures & Algorithms, Foundations of AI & Machine Learning, Matrix Computations, Python Programming, Object-Oriented Programming.",
      placeholder: false,
    },
  ],

  certifications: [
    {
      name: "Machine Learning Specialization",
      issuer: "DeepLearning.AI / Coursera",
      year: "2026",
      url: undefined,
      placeholder: false,
    },
  ],

  achievements: [
    {
      title: "Hackathon Finalist / Engineering Project Showcase",
      description:
        "Built an interactive data exploration web tool and presented system architecture to evaluation panel.",
      year: "2026",
      url: undefined,
      placeholder: false,
    },
  ],

  // Add verified LinkedIn-linked collaborator or mentor endorsements here when available
  testimonials: [],

  articles: [
    {
      slug: "realtime-asl-gesture-interpretation",
      title: "~12ms On-Device ASL Interpretation: MediaPipe Hand Tracking & Web Speech API",
      description:
        "Running hand-landmark tracking and gesture classification directly in the browser with JavaScript and speaking results via the Web Speech API.",
      publishedAt: "November 2026",
      readTime: "6 min read",
      tags: ["JavaScript", "MediaPipe Hands", "Web Speech API", "Accessibility"],
      platform: "Case Study",
      url: "/work/sign-to-voice",
      placeholder: false,
    },
    {
      slug: "resilient-nextjs-ecommerce-architecture",
      title: "Architecting Resilient Modern E-Commerce with Next.js 15, Prisma & Razorpay",
      description:
        "Building high-performance e-commerce platforms using Next.js 15 App Router, persistent Zustand client state, and secure server-side transactional payment verification.",
      publishedAt: "October 2026",
      readTime: "4 min read",
      tags: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL"],
      platform: "Case Study",
      url: "/work/the-crochet-diaryy",
      placeholder: false,
    },
    {
      slug: "campus-lost-and-found-portal",
      title: "Building a Campus Lost & Found Portal with React, TypeScript & Supabase",
      description:
        "Replacing noisy campus chat groups with searchable item reports, photo uploads, row-level security, and claim reference codes.",
      publishedAt: "December 2026",
      readTime: "4 min read",
      tags: ["TypeScript", "React", "Supabase", "Tailwind CSS"],
      platform: "Case Study",
      url: "/work/lost-and-found-portal-for-college",
      placeholder: false,
    },
  ],
};

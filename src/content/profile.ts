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
  type: "Work" | "Research" | "Leadership" | "Open Source";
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
    heroEyebrowRole: "FULL-STACK DEVELOPER & ML ENGINEER",
    heroSubline:
      "Full-stack web developer and machine learning engineer focused on practical software, clean architecture, and reliable systems.",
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
      statusText: "Open to full-time roles & select projects",
    },
    bioShort:
      "Software developer building full-stack applications and ML pipelines with clean architectures and disciplined engineering.",
    bioLong: [
      "I am an engineer focused on the intersection of modern web systems, computer vision, and applied machine learning. Most of my work involves Python and JavaScript, data labeling and preprocessing pipelines, OpenCV and NumPy workflows, and practical full-stack applications.",
      "I value architectural clarity: reliable data pipelines, automated toolchains, defensive programming, and avoiding unnecessary abstractions that make software difficult to reason about.",
    ],
    statement:
      "Full-stack engineer and machine learning practitioner building reliable web applications and intelligent data systems.",
    currently: [
      "Building machine learning & computer vision pipelines with Python, OpenCV, and NumPy",
      "Developing full-stack web applications and systems with Next.js, TypeScript, and Python",
      "Open to software engineering and machine learning roles",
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
      description: "Custom dataset curated with bounding box & semantic masks for object detection models.",
    },
    {
      value: "12%",
      label: "Accuracy Gain Measured",
      description: "Measured improvement in model validation precision by eliminating spatial label noise.",
    },
    {
      value: "< 50ms",
      label: "Minimax Decision Latency",
      description: "Deterministic alpha-beta game tree execution evaluated in pure client-side JavaScript.",
    },
    {
      value: "100%",
      label: "Automated Document Pipeline",
      description: "Server-side headless PDF generation pipeline built with Python and WeasyPrint.",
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
        "Automated Document Pipelines",
        "WeasyPrint",
      ],
    },
  ],

  projects: projectsData as Project[],

  experience: [
    {
      role: "Full-Stack & Machine Learning Systems Developer",
      organization: "Independent Development & Open Source",
      period: "2024 — Present",
      location: "Bengaluru, KA / Remote",
      type: "Work",
      summary:
        "Designing, building, and deploying client-side computer vision pipelines, full-stack Next.js applications, and interactive software systems.",
      bullets: [
        "Architected Sign-to-Voice, an accessibility computer vision engine running real-time ASL hand gesture tracking and speech synthesis over WebAssembly and WebGL with sub-20ms on-device latency.",
        "Developed The Crochet Diaryy, a full-stack e-commerce platform using Next.js 15 App Router, Prisma ORM, PostgreSQL, NextAuth.js v5, and Razorpay checkout.",
        "Built Lunexa, a responsive peer-to-peer collaborative learning web platform focused on clean indexing and zero layout shift.",
        "Programmed Moon Sweepers, an incremental automation mobile game built in Godot 4 and GDScript with custom touch mechanics and serialization.",
      ],
      placeholder: false,
    },
    {
      role: "Computer Vision & Dataset Annotation Specialist",
      organization: "Spatial Vision Research & Curation",
      period: "2025",
      location: "Bengaluru, KA",
      type: "Research",
      summary:
        "Curated, verified, and audited large-scale spatial computer vision datasets for object detection and boundary segmentation pipelines.",
      bullets: [
        "Curated and labeled 1,000+ spatial images with precise 2D bounding boxes and polygon masks for object recognition models.",
        "Engineered defensive Python data pre-processing scripts using OpenCV and NumPy for coordinate normalization and format conversion (YOLO/JSON).",
        "Conducted strict Quality Assurance (QA) audits across image datasets to eliminate annotation drift and reduce false positives in downstream models.",
      ],
      placeholder: false,
    },
  ],

  education: [
    {
      institution: "Bosscoder School of Technology (Partnered with S-VYASA)",
      degree: "Bachelor of Technology (B.Tech) - Computer Science (AI & Machine Learning)",
      period: "2024 — Present",
      location: "Bengaluru, KA",
      notes:
        "Relevant Coursework: Data Structures & Algorithms, Foundations of AI & Machine Learning, Matrix Computations, Python Programming, Object-Oriented Programming, Database Management Systems.",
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
      title: "Sub-20ms On-Device ASL Interpretation: Bridging WebAssembly, WebGL & Speech Synthesis",
      description:
        "Architecting browser-native computer vision pipelines with client-side landmark tracking and zero-latency synthesized voice output without external GPU servers.",
      publishedAt: "January 2026",
      readTime: "6 min read",
      tags: ["WebAssembly", "WebGL", "Computer Vision", "Accessibility"],
      platform: "Case Study",
      url: "/work/sign-to-voice",
      placeholder: false,
    },
    {
      slug: "resilient-nextjs-ecommerce-architecture",
      title: "Architecting Resilient Modern E-Commerce with Next.js 15, Prisma & Razorpay",
      description:
        "Building high-performance e-commerce platforms using Next.js 15 App Router, persistent Zustand client state, and secure server-side transactional payment verification.",
      publishedAt: "November 2025",
      readTime: "4 min read",
      tags: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL"],
      platform: "Case Study",
      url: "/work/the-crochet-diaryy",
      placeholder: false,
    },
    {
      slug: "deterministic-automation-godot-4",
      title: "Deterministic Incremental Loops & Touch Physics in Godot 4 / GDScript",
      description:
        "Structuring decoupled tick managers, upgrade graphs, and crash-safe local state serialization for mobile incremental automation games.",
      publishedAt: "October 2025",
      readTime: "5 min read",
      tags: ["Godot 4", "GDScript", "State Architecture", "Mobile"],
      platform: "Case Study",
      url: "/work/moon-sweepers",
      placeholder: false,
    },
  ],
};

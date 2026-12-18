export interface StoryStep {
  title: string;
  description: string;
}

export interface CurrentItem {
  title: string;
  description: string;
  items: string[];
}

export interface WorkingPrinciple {
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface SkillGroup {
  level: "comfortable" | "learning" | "exploring";
  title: string;
  description: string;
  technologies: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const profile = {
  name: "Ronel Melendrez",
  title: "IT Student · Software Developer · Startup Builder",
  introduction:
    "I'm an Information Technology student, software developer, and startup builder passionate about turning practical ideas into useful digital products through software engineering, mobile development, and AI exploration.",
  interests: [
    "Full-stack development",
    "Mobile development",
    "AI exploration",
    "Startup building",
  ],
} as const;

export const storySteps: StoryStep[] = [
  {
    title: "The Foundation",
    description:
      "My foundation is built through Information Technology studies, programming, and hands-on software development.",
  },
  {
    title: "The Exploration",
    description:
      "I explore different frameworks and development approaches to understand which tools best fit a real problem.",
  },
  {
    title: "The Building",
    description:
      "I turn concepts into working applications, with a preference for clean code and feature-based architecture that keeps each part focused and maintainable.",
  },
  {
    title: "The Expansion",
    description:
      "My technical range continues to grow through AI integration, computer vision, backend engineering, and startup development.",
  },
  {
    title: "The Direction",
    description:
      "I am focused on becoming a more capable software developer through continuous learning and practical experience.",
  },
];

export const currentItems: CurrentItem[] = [
  {
    title: "Education",
    description:
      "Information Technology student learning software development, information systems, programming, and other areas of IT.",
    items: [
      "Information Technology",
      "Software development",
      "Information systems",
    ],
  },
  {
    title: "Building",
    description:
      "Applying my learning through practical products and ongoing development work.",
    items: ["Farm2Home", "MedQuiz-ai", "Personal developer portfolio"],
  },
  {
    title: "Exploring",
    description:
      "Deepening my understanding of modern software and emerging technical areas.",
    items: [
      "Artificial intelligence",
      "Computer vision",
      "Backend engineering",
      "Application architecture",
    ],
  },
];

export const workingPrinciples: WorkingPrinciple[] = [
  {
    title: "Learn by Building",
    description:
      "Apply concepts through practical projects instead of learning in isolation.",
  },
  {
    title: "Think in Systems",
    description:
      "Prefer clean code and feature-based architecture so the system stays understandable, maintainable, and easy to evolve.",
  },
  {
    title: "Test and Improve",
    description:
      "Validate implementations, examine weaknesses, and refine the result.",
  },
  {
    title: "Solve Real Problems",
    description:
      "Focus on useful products and actual user needs rather than technology for its own sake.",
  },
];

export const processSteps: ProcessStep[] = [
  { title: "Understand", description: "Identify the problem." },
  { title: "Plan", description: "Design the solution." },
  { title: "Build", description: "Develop the application." },
  { title: "Improve", description: "Test and refine." },
];

export const skillGroups: SkillGroup[] = [
  {
    level: "comfortable",
    title: "Comfortable",
    description:
      "Tools and technologies I use regularly in practical projects.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Supabase",
      "Git",
    ],
  },
  {
    level: "learning",
    title: "Learning",
    description: "Areas I am actively strengthening through ongoing work.",
    technologies: [
      "Backend architecture",
      "Database optimization",
      "AI integration",
      "OCR",
    ],
  },
  {
    level: "exploring",
    title: "Exploring",
    description: "Emerging areas that are expanding my technical range.",
    technologies: [
      "Computer vision",
      "Machine learning",
      "Advanced AI applications",
    ],
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "What are you currently studying?",
    answer:
      "I am currently studying Information Technology at Caraga State University, with a focus on software development and practical information systems.",
  },
  {
    question: "What areas of technology interest you?",
    answer:
      "My main interests are full-stack web development, mobile application development, artificial intelligence, computer vision, software engineering, and startup product development.",
  },
  {
    question: "What projects are you currently working on?",
    answer:
      "I am continuing development on Farm2Home and building practical software projects such as MedQuiz-ai and my personal developer portfolio.",
  },
  {
    question: "Are you open to collaboration?",
    answer:
      "Yes. I am interested in meaningful projects, technical discussions, and collaborations that involve building useful products.",
  },
  {
    question: "Are you interested in internship opportunities?",
    answer:
      "Yes. I am open to internship opportunities where I can contribute, learn from a development team, and gain practical industry experience.",
  },
  {
    question: "What technologies do you commonly use?",
    answer:
      "I commonly work with TypeScript, JavaScript, React, Next.js, React Native, Expo, Supabase, and Git.",
  },
  {
    question: "Where are you based?",
    answer: "I am based in Ampayon, Butuan City, Agusan del Norte.",
  },
];

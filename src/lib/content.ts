// Single source of truth for portfolio content. Edit here, every page updates.

export const profile = {
  name: "Dharunkumar",
  first: "DHARUN",
  last: "KUMAR",
  role: "Software Engineer",
  company: "Zysk Technologies",
  location: "Bengaluru, India",
  email: "dev.dharunkumar@gmail.com",
  birthDate: "2004-06-05T00:00:00",
  tagline: "Caffeine in, clean commits out.",
  resume: "/Dharun-Resume.pdf",
  photo: "/IMG_20250817_223242.png",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/iamdharunkumar" },
  { label: "GitHub", href: "https://github.com/iamdharunkumar" },
  { label: "Instagram", href: "https://www.instagram.com/dharun._72/" },
];

export const manifesto =
  "I build the parts of software nobody sees and everybody feels — APIs that answer fast, queues that never drop a message, schemas that survive the next pivot. From Kotlin services to serverless pipelines on AWS, I care about systems that are secure, resilient and quietly excellent.";

export const stats = [
  { value: "02", label: "Years shipping production code" },
  { value: "03", label: "Engineering teams" },
  { value: "500+", label: "DSA problems solved" },
  { value: "∞", label: "Cups of coffee" },
];

export type Job = {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Zysk Technologies",
    role: "Software Engineer",
    location: "Bengaluru",
    period: "Jun 2026 — Present",
    current: true,
    summary:
      "Polyglot backend work across multiple client products — one week Kotlin, the next FastAPI, always production.",
    points: [
      "Build and maintain backend services in Kotlin and Python (FastAPI) across multiple client projects.",
      "Design GraphQL APIs and MySQL schemas that power product features end-to-end.",
      "Ship event-driven workloads on AWS — containers on ECR, storage on S3, AWS Lambda functions and message queues.",
      "Extend and maintain Laravel applications alongside newer services, keeping legacy and modern stacks talking.",
    ],
    stack: ["Kotlin", "Python", "FastAPI", "GraphQL", "MySQL", "AWS ECR", "S3", "Lambda", "SQS", "Laravel"],
  },
  {
    company: "Botify",
    role: "Software Development Engineer I",
    location: "Salem",
    period: "Jun 2025 — May 2026",
    summary: "Took a SaaS product from blank repo to paying customers.",
    points: [
      "Engineered a SaaS product with Next.js, Hono.js and PostgreSQL (Drizzle ORM), with Stripe & Razorpay subscription workflows.",
      "Implemented authentication and RESTful API endpoints using Hono.js and PostgreSQL.",
      "Owned the architecture from design to production — data modelling, payment flows and maintainability.",
    ],
    stack: ["Next.js", "Hono.js", "PostgreSQL", "Drizzle", "Stripe", "Razorpay", "TypeScript"],
  },
  {
    company: "Creation Technology",
    role: "Salesforce Associate",
    location: "Salem",
    period: "Jan 2025 — May 2025",
    summary: "Where it started: CRM automation and the discipline of enterprise systems.",
    points: [
      "Customized Salesforce CRM and automated workflows using Flows, Apex and Lightning components.",
      "Handled admin — user setup, object configuration, validation rules and reports.",
    ],
    stack: ["Salesforce", "Apex", "Flows", "Lightning"],
  },
];

export const stackRows = [
  ["Kotlin", "Python", "FastAPI", "GraphQL", "TypeScript", "Laravel", "Node.js", "Hono.js", "Java"],
  ["AWS Lambda", "S3", "ECR", "SQS", "Docker", "MySQL", "PostgreSQL", "MongoDB", "Next.js", "React"],
];

export const stackGroups = [
  { title: "Languages", items: ["Kotlin", "Python", "TypeScript", "JavaScript", "PHP", "Java", "C++", "C"] },
  { title: "Backend", items: ["FastAPI", "GraphQL", "Laravel", "Node.js", "Express", "Hono.js", "REST", "gRPC"] },
  { title: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Drizzle ORM", "Supabase", "Firebase"] },
  { title: "Cloud & Ops", items: ["AWS Lambda", "S3", "ECR", "SQS", "Docker", "Git", "GitHub"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind", "HTML", "CSS", "Figma"] },
];

export const projects = [
  {
    name: "Pothole Detection",
    kind: "Computer vision",
    year: "2024",
    blurb: "Real-time road hazard detection with YOLOv7 + Roboflow, an automated Node/Jimp pipeline and a React ops dashboard.",
    metric: "+65% detection accuracy",
    stack: ["YOLOv7", "Roboflow", "Node.js", "React"],
    hue: 78,
  },
  {
    name: "Job Portal",
    kind: "Full-stack platform",
    year: "2024",
    blurb: "Scalable hiring platform on React, Supabase and Clerk role management with a Shadcn UI front.",
    metric: "−70% onboarding time",
    stack: ["React", "Supabase", "Clerk", "Tailwind"],
    hue: 190,
  },
  {
    name: "QR-OTP Auth",
    kind: "Security",
    year: "2023",
    blurb: "QR-based one-time-password authentication designed to blunt man-in-the-middle attacks. Recognised at PALS Analysis.",
    metric: "MITM-resistant login",
    stack: ["Auth", "Cryptography", "Web"],
    hue: 320,
  },
  {
    name: "Drug Dispenser",
    kind: "Smart India Hackathon",
    year: "2023",
    blurb: "Doctors email prescriptions, patients scan a QR code and an automatic dispenser releases the medicine.",
    metric: "SIH finalist build",
    stack: ["IoT", "QR", "Email"],
    hue: 30,
  },
];

export const education = {
  degree: "B.Tech, Information Technology",
  school: "Sona College of Technology, Salem",
  period: "2021 — 2025",
  gpa: "7.7 / 10",
};

export const achievements = [
  { title: "Coding Excellence", text: "500+ problems solved across competitive coding platforms." },
  { title: "Security Innovation", text: "Recognised for a QR-based OTP authentication system during PALS Analysis." },
  { title: "Smart India Hackathon", text: "Built an automatic drug dispenser with QR-based prescription pickup." },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

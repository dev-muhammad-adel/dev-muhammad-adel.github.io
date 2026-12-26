export const profile = {
  name: "Mohamed Hussien",
  role: "Full-Stack Engineer",
  stack: "React, Next.js, TypeScript, Node.js and NestJS",
  location: "Jeddah, Saudi Arabia",
  availability: "Open to remote work · Open to relocate",
  summary:
    "I build web applications end to end: Next.js and React interfaces rendered with SSR and SSG, right-to-left Arabic and English UI, and the NestJS and PostgreSQL APIs behind them, from database schema and role-based access control to the screens people use every day.",
  years: "6+",
  email: "muhammed.hussien2030@gmail.com",
  github: "https://github.com/dev-muhammad-adel",
  linkedin: "https://linkedin.com/in/dev-muhammad-adel",
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js (SSR and SSG)",
      "TypeScript",
      "Tailwind CSS",
      "Ant Design",
      "Redux",
      "Zustand",
      "TanStack Query",
      "i18n and RTL",
      "SEO",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "REST API design",
      "PostgreSQL",
      "Redis",
      "Drizzle ORM",
      "JWT and role-based access control",
    ],
  },
  { group: "Mobile", items: ["React Native"] },
  {
    group: "Practices and tools",
    items: [
      "SOLID and design patterns",
      "Testing with Jest",
      "Code reviews",
      "Docker",
      "GitLab CI/CD",
      "Linux servers",
      "Git",
    ],
  },
];

export const experience = [
  {
    company: "Satr",
    role: "Full-Stack Software Engineer",
    period: "2025 – Present",
    place: "Saudi Arabia",
    points: [
      "Build and maintain frontend applications with React, Next.js and TypeScript, turning UI/UX designs and product requirements into maintainable interfaces and workflows.",
      "Delivered frontend work across three products: Slook AI, SECOP and Dafea.",
      "Integrate frontend applications with NestJS APIs and backend services, and take part in code reviews.",
    ],
  },
  {
    company: "Deplan",
    role: "Frontend Developer (part-time)",
    period: "Oct 2023 – Dec 2024",
    place: "",
    points: [
      "Built responsive interfaces with React and TypeScript as reusable components.",
      "Integrated REST APIs with data fetching, form validation and error states.",
    ],
  },
  {
    company: "Apps Square",
    role: "React and React Native Developer",
    period: "Oct 2020 – 2024",
    place: "",
    points: [
      "Built web interfaces with React, Next.js and TypeScript, including Outlet Plus, a production web application.",
      "Built reusable components and data-driven dashboards, and React Native features including ORB, a recycling app.",
    ],
  },
];

export const education = {
  school: "High Institute of Management and Information Technology, Kafr Elsheikh, Egypt",
  degree: "Bachelor's Degree in Computer Science, Grade A",
  period: "2016 – 2020",
};

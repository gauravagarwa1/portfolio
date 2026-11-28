export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    icon?: string;
    category: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Development",
    description: "Architecting robust APIs, backend services, and scalable server-side systems.",
    skills: [
      { name: "Java", category: "Backend" },
      { name: "Spring Boot", category: "Backend" },
      { name: "Python", category: "Backend" },
      { name: "Golang", category: "Backend" },
      { name: "Node.js", category: "Backend" },
      { name: "Express.js", category: "Backend" },
      { name: "Flask", category: "Backend" },
      { name: "REST APIs", category: "Backend" },
    ],
  },
  {
    title: "Frontend Development",
    description: "Crafting responsive, dynamic, and accessible user interfaces.",
    skills: [
      { name: "HTML5", category: "Frontend" },
      { name: "CSS3", category: "Frontend" },
      { name: "JavaScript (ES6+)", category: "Frontend" },
      { name: "React.js", category: "Frontend" },
      { name: "Angular", category: "Frontend" },
      { name: "Tailwind CSS", category: "Frontend" },
      { name: "Next.js", category: "Frontend" },
    ],
  },
  {
    title: "Databases & Infrastructure",
    description: "Designing schemas, handling data persistence, caching, and stream processing.",
    skills: [
      { name: "MySQL", category: "Database" },
      { name: "MongoDB", category: "Database" },
      { name: "Redis", category: "Database" },
      { name: "Kafka", category: "Infrastructure" },
      { name: "SQLite", category: "Database" },
      { name: "Linux", category: "Infrastructure" },
    ],
  },
  {
    title: "Programming & Fundamentals",
    description: "Core computer science principles and software engineering foundations.",
    skills: [
      { name: "C++", category: "Fundamentals" },
      { name: "OOP (Object-Oriented Programming)", category: "Fundamentals" },
      { name: "Data Structures & Algorithms", category: "Fundamentals" },
      { name: "Responsive Web Design", category: "Fundamentals" },
      { name: "Basic Data Analysis", category: "Fundamentals" },
    ],
  },
  {
    title: "Developer Tools & Platforms",
    description: "Everyday development tools, version control, and problem-solving platforms.",
    skills: [
      { name: "Git", category: "Tools" },
      { name: "GitHub", category: "Tools" },
      { name: "VS Code", category: "Tools" },
      { name: "Postman", category: "Tools" },
      { name: "LeetCode", category: "Platforms" },
      { name: "HackerRank", category: "Platforms" },
      { name: "GeeksforGeeks", category: "Platforms" },
    ],
  },
];

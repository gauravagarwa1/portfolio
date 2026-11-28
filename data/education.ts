export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  status: string;
  grade?: string;
  highlights: string[];
}

export const educationList: Education[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    field: "Computer Applications & Software Engineering",
    institution: "Alliance University",
    location: "Bengaluru, Karnataka",
    duration: "2026 (Currently Pursuing)",
    status: "Currently Pursuing",
    highlights: [
      "Focusing on advanced software engineering, backend architecture, scalable databases, and enterprise systems.",
      "Engaged in competitive problem solving, full-stack application development, and systems design.",
      "Active participant in technical symposiums, hackathons, and innovation events.",
    ],
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Applications",
    institution: "K.C. Das Commerce College, Gauhati University",
    location: "Guwahati, Assam",
    duration: "2022 – 2025",
    status: "Completed (June 2025)",
    grade: "CGPA: 6.5",
    highlights: [
      "Built a solid foundation in Data Structures, Object-Oriented Programming (Java/C++), Relational Databases (MySQL), and Web Technologies.",
      "Awarded First Prize in the Innovation Idea Competition organized by the Institution's Innovation Council.",
      "Developed capstone and course projects encompassing web platforms and machine learning prototypes.",
    ],
  },
];

export interface Experience {
  title: string;
  role: string;
  organization: string;
  duration: string;
  type: string;
  description: string[];
  skillsAcquired: string[];
}

export const experiences: Experience[] = [
  {
    title: "Accounting Support & Family Business Operations",
    role: "Operational & Accounting Associate",
    organization: "Family Business / CA Support Office",
    duration: "1.5+ Years",
    type: "Business Operations & Professional Practice",
    description: [
      "Supported accounting-related operational tasks and compliance documentation under the guidance of a Chartered Accountant.",
      "Contributed directly to daily family business administration, inventory logging, and financial ledger reconciliation.",
      "Developed a robust practical understanding of commercial workflows, transactional discipline, and business accountability.",
      "Enhanced cross-functional communication, methodical problem-solving abilities, and personal responsibility in handling critical operational data.",
    ],
    skillsAcquired: [
      "Financial Data Reconciliation",
      "Operational Workflow Analysis",
      "Business Communication",
      "Problem Solving & Responsibility",
      "Data Integrity & Organization",
    ],
  },
];

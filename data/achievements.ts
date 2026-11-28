export interface Achievement {
  title: string;
  organization: string;
  date: string;
  badge: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    title: "First Prize – Innovation Idea Competition",
    organization: "K.C. Das Commerce College in collaboration with Institution's Innovation Council (IIC)",
    date: "August 2024",
    badge: "1st Place Winner",
    description:
      "Secured 1st Place for conceptualizing and pitching a practical technology solution addressing real-world operational challenges, evaluated on technical feasibility and impact.",
  },
  {
    title: "Smart India Hackathon Participant",
    organization: "Ministry of Education & AICTE",
    date: "October 2024",
    badge: "National Hackathon",
    description:
      "Competed in the prestigious nationwide innovation hackathon, collaborating on technology solutions for national problem statements.",
  },
  {
    title: "National Workshop on Artificial Intelligence",
    organization: "Education and Healthcare Perspective",
    date: "May 2024",
    badge: "Technical Workshop",
    description:
      "Participated in intensive sessions examining practical applications of Artificial Intelligence, Computer Vision, and Predictive Modeling across healthcare and educational domains.",
  },
  {
    title: "Startup Manthan 3.0 – Assam Chapter",
    organization: "Assam Startup – The Nest & IIM Calcutta Innovation Park",
    date: "2024",
    badge: "Startup Incubation",
    description:
      "Engaged with entrepreneurial founders, industry mentors, and venture builders on scalable digital products, go-to-market strategies, and tech innovation.",
  },
  {
    title: "Certified Young Industry Enthusiast – Capital Markets",
    organization: "Infosys",
    date: "Certified",
    badge: "Industry Certification",
    description:
      "Certified in core capital market fundamentals, trading lifecycle mechanics, financial instruments, and digital systems architecture in financial services.",
  },
];

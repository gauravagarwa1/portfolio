export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  tagline: string;
  category: "Full-Stack" | "Backend / Web" | "Data & Web" | "Computer Vision";
  problemSolved: string;
  keyFeatures: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  architectureDetails: string;
  highlights: string[];
  systemFlow: string[];
}

export const projects: Project[] = [
  {
    slug: "relieflink-india",
    title: "ReliefLink India – Disaster Relief & Resource Coordination Platform",
    tagline: "Role-based Disaster Relief & Real-time Resource Management System",
    category: "Full-Stack",
    shortDescription:
      "A role-based disaster relief platform designed to connect administrators, NGOs, shelter managers, donors, volunteers, and beneficiaries during humanitarian crises.",
    problemSolved:
      "In critical disaster situations, fragmented communication and opaque supply chains lead to severe resource bottlenecks, duplicate relief dispatches, and delayed assistance. ReliefLink India establishes an organized hub where verified aid requests directly match donor pledges and volunteer logistics.",
    keyFeatures: [
      "Role-Based Access Control (Admins, NGOs, Donors, Volunteers, Shelter Managers, Beneficiaries)",
      "Disaster Incident Reporting with geographic coordinates and severity tagging",
      "Dynamic Resource Needs Management with prioritized demand lists",
      "NGO Verification Workflow for verified credibility and aid distribution integrity",
      "Resource Offers and Pledges tracking from inception to fulfillment",
      "End-to-End Delivery Tracking with real-time status updates",
      "Map-based Needs & Relief Camps Visualization",
      "Data Export pipeline supporting CSV and JSON audits",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "JavaScript", "HTML5", "CSS3", "REST APIs"],
    githubUrl: "https://github.com/gauravagarwa1/FFT_Relieflink_Capstone_Project",
    architectureDetails:
      "Engineered as a modular Node.js/Express service with MongoDB collections for users, shelters, incident reports, and pledges. Employs JWT session security, strict middleware authorization gates, and clean separation between transactional records and geographic queries.",
    highlights: [
      "Streamlined coordination among 6 distinct disaster relief personas",
      "Automated verification safeguards to prevent duplicate or fraudulent relief pledges",
      "Audit-ready data export capabilities for transparent relief compliance",
    ],
    systemFlow: [
      "Incident or distress call logged by beneficiary or shelter manager",
      "Admin reviews incident urgency and marks verified priority zones",
      "NGOs and Donors pledge matching supplies, food, or medical aid",
      "Volunteers receive pickup and transit orders with delivery checkpoint verification",
      "Platform marks demand as fulfilled and archives ledger logs",
    ],
  },
  {
    slug: "verifai",
    title: "VerifAI – Curated Official-Source Search Portal",
    tagline: "Curated Directory & Search Engine for Government and Public Institutions",
    category: "Backend / Web",
    shortDescription:
      "A searchable portal that organizes government and public-institution websites to make reliable information sources easier to discover.",
    problemSolved:
      "Citizens and researchers frequently struggle with misinformation, SEO spam, and phishing sites when seeking authoritative government and public policies. VerifAI provides a strictly curated directory of verified civic, statutory, and official portals.",
    keyFeatures: [
      "Authoritative Source Directory categorized by governance domain",
      "Multi-faceted Filtering across categories, ministries, and jurisdictions",
      "Interactive Sorting by relevance, frequency of updates, and portal authority",
      "Saved Sources bookmarking for personalized user research workspaces",
      "Session-based Search History tracking with one-click re-querying",
      "Secure User Authentication with hashed password storage",
      "Lightweight SQLite-backed relational storage for reliable query latency",
    ],
    technologies: ["Python", "Flask", "SQLite", "JavaScript", "HTML5", "CSS3", "REST APIs"],
    githubUrl: "https://github.com/gauravagarwa1",
    architectureDetails:
      "Built with Python Flask using modular blueprints, SQLite relational schema with indexing on category, country, and query tokens. Password hashing powered by Werkzeug security, with clean JSON endpoints consumed by client-side filtering scripts.",
    highlights: [
      "Guarantees 100% verified official-source destinations without malicious redirection",
      "Instant client-side filter rendering with zero-bloat responsive UI",
      "Strict data classification separating public civic registries from user sessions",
    ],
    systemFlow: [
      "User performs keyword search or applies categorical filters (e.g., Taxation, Healthcare, Education)",
      "Flask backend queries indexed SQLite catalog and returns ranked, verified endpoints",
      "Authenticated users can pin frequently visited portals to their personal dashboard",
      "Search logs provide quick re-access to previously explored public documents",
    ],
  },
  {
    slug: "project-phoenix",
    title: "Project Phoenix – Student Learning & Analytics Dashboard",
    tagline: "Educational Platform combining Academic Workflows with Data Visualization",
    category: "Data & Web",
    shortDescription:
      "An educational platform combining student and teacher workflows with data analysis and interactive visualization.",
    problemSolved:
      "Educators often lack clear, actionable insights into student performance trajectories, while students lack unified dashboards to monitor assignments, grades, and career readiness. Project Phoenix bridges pedagogy with actionable analytics.",
    keyFeatures: [
      "Dual Role Dashboards tailored specifically for students and instructors",
      "Assignment Lifecycle Management (distribution, submission, evaluation, feedback)",
      "Automated In-App Notification system for deadlines and grade postings",
      "Curated Career Guidance module matching academic strengths to industry skills",
      "Dataset Upload engine for academic and analytical projects",
      "Automated Data-Quality Summaries (null checks, distribution analysis)",
      "Interactive Data Visualizations & Trend Charts",
      "Exportable Grade and Analytic Reports in CSV format",
    ],
    technologies: ["Python", "Flask", "SQLite", "JavaScript", "HTML5", "CSS3", "Data Visualization"],
    githubUrl: "https://github.com/gauravagarwa1",
    architectureDetails:
      "Architected around Flask MVC principles with SQLite database schemas handling relational student-teacher mappings, assignment submissions, and dataset metadata. Client-side chart rendering utilizes interactive JavaScript visualization components.",
    highlights: [
      "Seamless bridge between daily classroom tasks and high-level educational data analytics",
      "Instant data-quality inspections for uploaded CSV datasets",
      "Empowers educators to identify at-risk performance early through visual trends",
    ],
    systemFlow: [
      "Educator creates assignments and sets grading criteria",
      "Student uploads submissions and tracks pending deadlines",
      "Evaluation triggers instant student alerts and updates course grade distributions",
      "Analytics tab computes cohort averages, grade curves, and data-quality summaries",
    ],
  },
  {
    slug: "face-recognition-attendance",
    title: "Face Recognition Attendance System",
    tagline: "Computer Vision Prototype for Automated Biometric Attendance",
    category: "Computer Vision",
    shortDescription:
      "A Python-based attendance prototype using computer vision and facial recognition to eliminate manual attendance recording errors.",
    problemSolved:
      "Manual paper attendance and card-swiping are prone to proxy attendance, human error, and time loss in academic and corporate settings. This system automates student and personnel identification via optical verification.",
    keyFeatures: [
      "Real-time Face Detection and Facial Landmark Localization",
      "High-Accuracy Facial Encoding Comparison using 128-d vector embeddings",
      "Automated Real-time Identification from live video capture streams",
      "Timestamped Attendance Logging with anti-duplicate cooldown logic",
      "Exportable Structured Data Storage in CSV and JSON formats",
      "Visual confirmation bounding boxes and match status overlays",
    ],
    technologies: ["Python", "OpenCV", "face-recognition", "dlib", "CSV", "JSON"],
    githubUrl: "https://github.com/gauravagarwa1",
    architectureDetails:
      "Implements OpenCV video frame polling pipelines fed into deep-learning facial embedding extractors. Generates 128-dimensional biometric embeddings matched against a pre-registered local database via Euclidean distance thresholds.",
    highlights: [
      "Eliminates proxy attendance with sub-second biometric verification",
      "Operates efficiently on standard webcam hardware without specialized scanners",
      "Clean structured logging pipeline directly producing attendance sheets",
    ],
    systemFlow: [
      "Video feed captures incoming personnel frame-by-frame via OpenCV",
      "Face detection pipeline extracts face landmarks and computes 128-d encodings",
      "Encodings are compared against enrolled student profiles with confidence scoring",
      "Successful match triggers timestamped attendance log into structured CSV file",
    ],
  },
];

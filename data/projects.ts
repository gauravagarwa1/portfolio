export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  tagline: string;
  category: "Full-Stack" | "Backend / Web" | "Data & Web" | "Computer Vision" | "Frontend / UI" | "Academic / Analytics";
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
    title: "ReliefLink India — Disaster Relief Coordination",
    tagline: "A role-oriented workspace for coordinating incident reports and aid requests",
    category: "Full-Stack",
    shortDescription:
      "A prototype that brings incident reporting, resource needs, donor offers, pledges, and delivery updates into one shared workspace.",
    problemSolved:
      "Disaster-response information can become fragmented across separate groups and spreadsheets. ReliefLink demonstrates a common workflow for submitting reports, reviewing needs, coordinating offers, and tracking fulfilment.",
    keyFeatures: [
      "Role-oriented workspaces for administrators, NGOs, shelters, donors, volunteers, and beneficiaries",
      "Incident submissions with evidence and an administrator review step",
      "Resource requests linked to reviewed incidents",
      "Donor offers, pledges, and delivery-status updates",
      "Leaflet needs map using OpenStreetMap tiles",
      "JSON workspace backup and CSV exports",
    ],
    technologies: ["Node.js", "Express 5", "MongoDB", "JavaScript", "HTML", "CSS", "Leaflet"],
    githubUrl: "https://github.com/gauravagarwa1/FFT_Relieflink_Capstone_Project",
    architectureDetails:
      "The browser UI is served from public/ and calls an Express API in server.js. Workspace state is stored in MongoDB. The current role selector and role-specific screens are a demonstration interface; the repository README explicitly notes that production authentication and server-side per-record authorization are not implemented.",
    highlights: [
      "Separate review steps for incident reports and resource requests",
      "Shared API-backed workspace state with map and export features",
      "Clear prototype boundaries around identity, verification, and operational use",
    ],
    systemFlow: [
      "A beneficiary or shelter manager submits an incident report with evidence",
      "An administrator reviews the report and records a decision",
      "An NGO or shelter submits a resource request linked to a reviewed incident",
      "Donors publish offers and record pledges against open needs",
      "The workspace records delivery-status changes and supports data export",
    ],
  },
  {
    slug: "project-phoenix",
    title: "Project Phoenix — Student Development Platform",
    tagline: "A multi-role learning, skills, guidance, and career-readiness prototype",
    category: "Data & Web",
    shortDescription:
      "A Next.js application with student, teacher, parent, counsellor, administrator, and recruiter demo portals spanning a Class 6-to-employment learning journey.",
    problemSolved:
      "Student work, feedback, skill development, and career exploration are often spread across disconnected tools. Phoenix demonstrates a unified journey where project work and teacher review feed a learner's development record.",
    keyFeatures: [
      "Six role-based demonstration portals and a public curriculum explorer",
      "Seeded project library with search, filters, bookmarks, milestones, and submissions",
      "Deterministic six-criterion evaluation that remains provisional until teacher review",
      "Teacher approval or return-for-revision workflow",
      "Skill, certificate, notification, and parent-report updates after teacher approval",
      "Career guidance, counsellor workflows, and consent-oriented graduate discovery",
      "JSON import/export, localStorage recovery, and API endpoints for health, evaluation, and candidate filtering",
    ],
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Recharts", "Vitest"],
    githubUrl: "https://github.com/gauravagarwa1/PROJECT-PHOENIX",
    liveUrl: "https://phoenix-origin.vercel.app",
    architectureDetails:
      "The app uses the Next.js App Router and a PhoenixContext backed primarily by browser localStorage. API routes provide health information, deterministic evaluation, candidate filtering, and a server-side JSON snapshot endpoint. The Vercel snapshot path uses /tmp and should not be treated as durable database storage. Demo role switching is not production authentication.",
    highlights: [
      "Student submission → provisional evaluation → teacher decision workflow",
      "Automated tests cover core workflows, privacy filters, and localStorage recovery",
      "Candidate filtering is implemented in the demo; production identity, authorization, and durable storage still require hardening",
    ],
    systemFlow: [
      "A learner explores the curriculum and chooses a seeded project",
      "The student records milestones and submits a project draft",
      "The deterministic demo evaluator creates a provisional rubric report",
      "A teacher reviews the work and approves it or returns it for revision",
      "Approval updates the demonstration skill, certificate, notification, and parent-report records",
    ],
  },
  {
    slug: "parkside-smart-parking",
    title: "Parkside Smart Parking",
    tagline: "Parking inventory, reservations, and driver booking management",
    category: "Full-Stack",
    shortDescription:
      "A Flask application where drivers can register, inspect car and bike availability, reserve spaces, view bookings, and cancel eligible reservations.",
    problemSolved:
      "Drivers need a simple way to view available parking spaces and understand the cost before booking. Parkside provides a browser workflow for checking inventory and managing time-based reservations.",
    keyFeatures: [
      "Driver registration and sign-in",
      "Separate car and bike parking inventory",
      "Reservations for 1–24 whole hours with stored booking totals",
      "Driver booking history and cancellation",
      "Administrator tools for parking-space inventory and reservations",
      "JSON API, health endpoint, and unit tests",
    ],
    technologies: ["Python", "Flask", "SQLAlchemy", "SQLite", "PostgreSQL", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/gauravagarwa1/parkside-smartparking-app",
    architectureDetails:
      "A Flask application exposes browser routes and JSON endpoints. SQLAlchemy uses SQLite for local development and can use PostgreSQL when DATABASE_URL is configured. The repository includes tests that use a temporary SQLite database.",
    highlights: [
      "Reservation total is calculated and saved when a booking is created",
      "Driver and administrator workflows are separated",
      "Hosted deployment configuration and environment-variable template are included",
    ],
    systemFlow: [
      "A driver registers or signs in",
      "The driver checks available spaces by vehicle type",
      "The driver selects a space and booking duration",
      "The application calculates the price and creates the reservation",
      "The driver reviews or cancels an eligible booking while administrators manage inventory",
    ],
  },
  {
    slug: "campus-library-desk",
    title: "Campus Library Desk",
    tagline: "A Flask and SQLite application for student and librarian workflows",
    category: "Backend / Web",
    shortDescription:
      "A college library application with a searchable book catalogue, controlled issuing and returns, overdue fines, and separate dashboards.",
    problemSolved:
      "A small college library needs consistent circulation rules and a clear view of active loans. Campus Library Desk implements common issuing limits and fine calculations in a compact web application.",
    keyFeatures: [
      "Student and librarian dashboards",
      "Searchable catalogue with available-copy counts",
      "Maximum of three active books per student",
      "Seven-day loan period",
      "₹2 per overdue day, capped at ₹50 per book",
      "Temporary five-minute account lock after three incorrect login attempts",
    ],
    technologies: ["Python", "Flask", "SQLite", "Bootstrap 5", "Chart.js", "Werkzeug"],
    githubUrl: "https://github.com/gauravagarwa1/Python_Librarian",
    architectureDetails:
      "Flask routes use SQLite tables for users, books, and loans. Passwords are stored as Werkzeug hashes. The app seeds public demo accounts and a starter catalogue during database initialization; the SQLite database is generated locally and ignored by Git.",
    highlights: [
      "Loan rules and capped fine calculation are implemented in the return workflow",
      "Role-checked routes separate student and librarian functions",
      "Demo credentials and production-hardening notes are documented in the repository",
    ],
    systemFlow: [
      "A student or librarian signs in with a demo account",
      "Students browse available books and issue up to three active loans",
      "The application assigns a seven-day due date",
      "Students return books with the fine calculated from overdue days",
      "Librarians review circulation metrics and manage loan dates",
    ],
  },
  {
    slug: "verifai",
    title: "VerifAI — Curated Official-Source Search Portal",
    tagline: "Search and filter a curated directory of public and government portals",
    category: "Backend / Web",
    shortDescription:
      "A Flask application that helps users discover curated government and public-institution portal links through keyword search and category filters.",
    problemSolved:
      "Finding authoritative public information can be difficult when search results include unrelated or misleading pages. VerifAI narrows discovery to a maintained catalogue of official-source destinations.",
    keyFeatures: [
      "Curated portal catalogue with category and country filters",
      "Keyword matching and relevance ranking over catalogue fields",
      "Saved sources and account-specific search history",
      "SQLite-backed account and activity storage",
      "Password hashing and responsive browser interface",
    ],
    technologies: ["Python", "Flask", "SQLite", "JavaScript", "HTML", "CSS"],
    githubUrl: "https://github.com/gauravagarwa1/Verified-Search-Engines",
    architectureDetails:
      "A Flask application uses a manually maintained portal catalogue in data.py and matching/ranking logic in engine.py. Accounts, saved items, and search history use SQLite. The app does not crawl the web or independently verify the truth of every page or claim on a linked site.",
    highlights: [
      "Search and filtering across a curated public-portal catalogue",
      "User-specific saved sources and search history",
      "README documents the limits of catalogue curation and domain checks",
    ],
    systemFlow: [
      "A user enters a query or selects category and country filters",
      "The Flask backend searches the curated catalogue and scores matching fields",
      "Matching portal records are returned to the browser",
      "Signed-in users can save sources and revisit their search history",
    ],
  },
  {
    slug: "priviachat-ui",
    title: "PriviaChat — Messaging Interface Prototype",
    tagline: "A privacy-oriented chat UI exploration",
    category: "Frontend / UI",
    shortDescription:
      "A React interface prototype with authentication, chat, QR contact, folders, profile, and settings screens.",
    problemSolved:
      "Messaging products need clear ways to organize conversations and manage contact discovery. PriviaChat explores those interaction patterns in a responsive front-end prototype.",
    keyFeatures: [
      "Authentication screen and client-side protected routes",
      "Chat list and individual conversation screens",
      "QR contact flow",
      "Conversation folders",
      "Profile and settings screens",
    ],
    technologies: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Zustand", "Supabase JS"],
    githubUrl: "https://github.com/gauravagarwa1/priviachat-ui-ux-design-project",
    architectureDetails:
      "The repository is a Vite/React front end with React Router and Zustand. A Supabase client scaffold reads Vite environment variables. The current source should be described as a UI prototype; it does not establish production message delivery or independently audited end-to-end encryption.",
    highlights: [
      "Distinct screens for conversations, QR contact discovery, and folders",
      "Client-side route and state patterns",
      "Environment template and README now describe the prototype boundary",
    ],
    systemFlow: [
      "A user opens the sign-in screen",
      "The client-side demo state enters the chat list",
      "The user explores a conversation or QR contact screen",
      "Folders, profile, and settings provide supporting navigation",
    ],
  },
  {
    slug: "face-recognition-attendance",
    title: "Face Recognition Attendance Prototype",
    tagline: "A Python computer-vision learning project",
    category: "Computer Vision",
    shortDescription:
      "A webcam-based experiment using OpenCV and face-recognition encodings to identify enrolled sample users and write attendance rows to CSV.",
    problemSolved:
      "The project explores how computer vision can support an attendance workflow, from capturing reference images to recording a recognized name and timestamp.",
    keyFeatures: [
      "OpenCV face-detection experiments",
      "Webcam capture of local training images",
      "Facial-encoding comparison using the face-recognition package",
      "Name and roll-number mapping in local JSON data",
      "Date-based CSV attendance output",
    ],
    technologies: ["Python", "OpenCV", "face-recognition", "dlib", "CSV", "JSON"],
    githubUrl: "https://github.com/gauravagarwa1/My-Sample-Projects",
    architectureDetails:
      "The repository contains several iterations of face detection and attendance scripts. The final experiment loads local training images, computes encodings, compares webcam frames, and writes attendance records to CSV. Face images and attendance logs are sensitive data; this is not a production identity system.",
    highlights: [
      "Combines webcam capture, face encodings, and local attendance logging",
      "Uses local files for training samples and attendance records",
      "Requires informed consent and careful handling of biometric data",
    ],
    systemFlow: [
      "A user enrolls a sample profile and captures reference images",
      "The script loads face encodings from the local training directory",
      "A webcam frame is checked against enrolled encodings",
      "A recognized sample user is written to a dated CSV attendance file",
    ],
  },
  {
    slug: "data-science-coursework",
    title: "Applied Data Science Coursework",
    tagline: "Notebook-based analysis, regression, and case studies",
    category: "Academic / Analytics",
    shortDescription:
      "A collection of notebooks, datasets, and reports covering exploratory analysis and supervised-learning exercises.",
    problemSolved:
      "The coursework builds practical experience with data preparation, visualization, train/test splits, and basic model evaluation across small datasets.",
    keyFeatures: [
      "Salary prediction using scikit-learn LinearRegression",
      "Exploratory data analysis notebooks and reports",
      "CSV datasets kept alongside project notebooks",
      "Case studies and mini-project documentation",
    ],
    technologies: ["Python", "pandas", "NumPy", "Matplotlib", "scikit-learn", "Jupyter"],
    githubUrl: "https://github.com/gauravagarwa1/ADST_Gaurav",
    architectureDetails:
      "The repository is a coursework collection rather than a deployed web application. The salary regression notebook uses a small CSV dataset, an 80/20 train/test split with a fixed random state, and scikit-learn LinearRegression.",
    highlights: [
      "Notebook and dataset organization across mini-projects",
      "Hands-on model training and evaluation",
      "Clear separation between coursework and deployed applications",
    ],
    systemFlow: [
      "Load a project dataset into a notebook",
      "Inspect and prepare the data for analysis",
      "Explore variables and visualize patterns",
      "Train a simple model where applicable and evaluate the test results",
      "Record findings in the notebook and accompanying report",
    ],
  },
];

# Gaurav Agarwal — Personal Software Engineering Portfolio

A premium, production-ready developer portfolio engineered for **Gaurav Agarwal**, an aspiring software developer pursuing MCA at **Alliance University, Bengaluru**. Designed with a dark-first aesthetic inspired by Linear, Vercel, and Raycast, showcasing real-world backend architectures, full-stack systems, computer vision prototypes, verified achievements, and academic foundations.

---

## 🌟 Key Highlights & Engineering Features

- **Dark-First Modern UI**: Deep charcoal palette (`#090D16`), electric violet (`#8B5CF6`) and soft cyan (`#06B6D4`) glowing accents, glassmorphic panels, and subtle developer grid patterns.
- **Interactive Developer Workspace Hero**: Interactive code editor displaying backend services (`ReliefLink.ts`, `VerifAI.py`, `Vision.py`), live server status simulation, and quick clipboard copy.
- **Floating Responsive Navigation**: Dynamic blur glassmorphism, active section detection on scroll, mobile drawer, and light/dark theme toggle.
- **Comprehensive Project Showcase**: Detailed cards for all 4 major projects with individual dedicated architecture routes (`/projects/[slug]`):
  - **ReliefLink India** — Disaster Relief & Resource Coordination Platform (Node.js, Express.js, MongoDB)
  - **VerifAI** — Curated Official-Source Search Portal (Python, Flask, SQLite)
  - **Project Phoenix** — Student Learning & Analytics Dashboard (Python, Flask, SQLite, Data Viz)
  - **Face Recognition Attendance System** — Computer Vision Prototype (Python, OpenCV, face-recognition)
- **Functional Contact Form & API**: Full server-side validation (`/api/contact`), honeypot spam protection, live toast notifications, and client-side error handling.
- **Verified Resume Integration**: Direct download linking to the actual verified PDF file at `/public/Gaurav_Agarwal_Resume.pdf`.
- **Production-Grade SEO**: Configured Open Graph tags, Twitter metadata, dynamic `sitemap.xml`, `robots.txt`, and semantic HTML.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion |
| **Icons & Visuals** | Lucide React, Custom SVG Vector Favicon |
| **Backend & APIs** | Next.js API Routes (Node.js runtime, strict server-side validation) |
| **Styling & Theme** | Tailwind CSS with custom glassmorphism utilities & CSS variables |
| **Deployment** | Vercel / Node.js production server |

---

## 📁 Project Architecture & Folder Structure

```
.
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Server-side contact validation & dispatch
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx          # Dedicated project architectural breakdown (SSG)
│   ├── globals.css               # Dark theme variables, glassmorphism, custom scrollbar
│   ├── icon.svg                  # GA branded favicon SVG
│   ├── layout.tsx                # Metadata, Open Graph, SEO, font definitions
│   ├── not-found.tsx             # Custom developer 404 screen
│   ├── page.tsx                  # Single-page portfolio aggregating all sections
│   ├── robots.ts                 # Crawler permissions & sitemap directive
│   └── sitemap.ts                # Dynamic search index generation
├── components/
│   ├── About.tsx                 # Academic context, technical overview, quick stats panel
│   ├── Achievements.tsx          # 5 verified awards, hackathons, and certifications
│   ├── CodingProfiles.tsx        # GitHub, LinkedIn, HackerRank, LeetCode, GFG cards
│   ├── Contact.tsx               # Interactive contact form & email copy utility
│   ├── Education.tsx             # MCA & BCA chronological milestone timeline
│   ├── Experience.tsx            # Accounting Support & Business Operations framing
│   ├── Footer.tsx                # Brand signature, navigation grid, dynamic copyright
│   ├── Hero.tsx                  # Headline, CTA buttons, interactive code workspace
│   ├── Navbar.tsx                # Floating glass navbar with active section observer
│   ├── ProjectCard.tsx           # Project card with tags, problem statement, CTAs
│   ├── Projects.tsx              # Grid layout for featured systems
│   ├── Skills.tsx                # Filterable skills categorized into 5 domains
│   └── ThemeToggle.tsx           # Light / Dark theme persistence
├── data/
│   ├── achievements.ts           # Verified honors and competition history
│   ├── codingProfiles.ts         # Profile URLs and technical highlights
│   ├── education.ts              # Degree timelines, institutions, and CGPA
│   ├── experience.ts             # Professional business operations details
│   ├── projects.ts               # Complete specifications, architectures, flows
│   └── skills.ts                 # Categorized technical competencies
├── lib/
│   └── utils.ts                  # Tailwind clsx merge utility
├── public/
│   ├── favicon.svg               # Vector brand icon
│   └── Gaurav_Agarwal_Resume.pdf # Authentic downloadable resume
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Local Development Setup

1. **Clone or navigate to the repository directory**:
   ```bash
   cd gaurav-agarwal-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Execute Production Build**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🔒 Environment Variables (Optional for External Email Gateways)

The contact form currently validates inputs and logs submissions on the server. If you wish to forward emails directly via Resend, SendGrid, or EmailJS, create a `.env.local` file:

```env
# Optional: Resend API Key for automated inbox forwarding
RESEND_API_KEY=your_resend_api_key_here

# Target inbox for inbound inquiries
CONTACT_RECEIVER_EMAIL=gaurav05gopi@gmail.com
```

---

## 🚢 GitHub Upload Instructions

To push this codebase to your GitHub account (`https://github.com/gauravagarwa1`):

```bash
# 1. Initialize git if not already initialized
git init

# 2. Stage all project files
git add .

# 3. Create initial commit
git commit -m "feat: complete production-ready personal developer portfolio"

# 4. Rename default branch to main
git branch -M main

# 5. Link to your remote GitHub repository
git remote add origin https://github.com/gauravagarwa1/portfolio.git

# 6. Push code to main
git push -u origin main
```

---

## ⚡ Vercel Deployment Instructions

1. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"Add New..."** &rarr; **"Project"**.
3. Select your repository `portfolio` and click **"Import"**.
4. Keep the Framework Preset as **Next.js**.
5. Click **"Deploy"**. Vercel will automatically build the static pages and serverless API functions.

---

## 📝 Remaining Placeholders & Optional Enhancements

- **HackerRank, LeetCode & GeeksforGeeks URLs**: Currently configured with clean standard URLs (`https://hackerrank.com/profile/gauravagarwa1`, `https://leetcode.com/u/gauravagarwa1/`, etc.). Update the links in `data/codingProfiles.ts` with your specific vanity usernames if different.
- **Live Demo Links**: For projects hosted online in the future, populate `liveUrl` inside `data/projects.ts` to automatically display live demo buttons on the project cards and detail pages.

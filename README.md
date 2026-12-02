# Gaurav Agarwal — Developer Portfolio

Personal software-development portfolio built with **Next.js 14.2**, **React 18**, TypeScript, and Tailwind CSS. It presents project case studies, technical skills, education, experience, achievements, coding profiles, and contact details.

**Live portfolio:** [gauravagarwa1.vercel.app](https://gauravagarwa1.vercel.app)

## Portfolio sections

- **Hero and About:** introduction, technical focus, and quick navigation.
- **Skills:** categorized languages, frontend/backend frameworks, databases, and tools.
- **Projects:** detailed case studies with repository links and architecture pages.
- **Education and Experience:** academic timeline and business-operations experience.
- **Achievements:** competition, workshop, and certification highlights.
- **Coding Profiles:** GitHub, LinkedIn, and coding-platform links.
- **Contact:** validated contact form API and direct email links.

## Featured projects

| Project | Stack | Repository |
|---|---|---|
| ReliefLink India — disaster relief coordination prototype | Node.js, Express, MongoDB, JavaScript, Leaflet | [FFT_Relieflink_Capstone_Project](https://github.com/gauravagarwa1/FFT_Relieflink_Capstone_Project) |
| Project Phoenix — multi-role student development prototype | Next.js 15, React 19, TypeScript, Tailwind CSS, Recharts | [PROJECT-PHOENIX](https://github.com/gauravagarwa1/PROJECT-PHOENIX) |
| Parkside Smart Parking | Python, Flask, SQLAlchemy, SQLite/PostgreSQL | [parkside-smartparking-app](https://github.com/gauravagarwa1/parkside-smartparking-app) |
| Campus Library Desk | Python, Flask, SQLite, Bootstrap | [Python_Librarian](https://github.com/gauravagarwa1/Python_Librarian) |
| VerifAI — curated official-source portal directory | Python, Flask, SQLite | [Verified-Search-Engines](https://github.com/gauravagarwa1/Verified-Search-Engines) |
| PriviaChat — messaging interface prototype | React, TypeScript, Vite, Tailwind CSS | [priviachat-ui-ux-design-project](https://github.com/gauravagarwa1/priviachat-ui-ux-design-project) |
| Face Recognition Attendance prototype | Python, OpenCV, face-recognition | [My-Sample-Projects](https://github.com/gauravagarwa1/My-Sample-Projects) |
| Applied Data Science coursework | Python, pandas, Matplotlib, scikit-learn | [ADST_Gaurav](https://github.com/gauravagarwa1/ADST_Gaurav) |

Project detail pages are generated from `data/projects.ts` at `/projects/[slug]`.

## Technology

| Area | Stack |
|---|---|
| Framework | Next.js 14.2.18 App Router |
| UI | React 18, TypeScript, Tailwind CSS |
| Motion | Framer Motion |
| Icons | Lucide React |
| Server | Next.js API route for contact-form validation and email delivery (when configured) |
| Deployment | Vercel |

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/gauravagarwa1/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

Other scripts:

```bash
npm run lint
```

## Contact form configuration

The contact API can send messages through Resend when the following server-only environment variables are configured in the deployment environment:

```env
RESEND_API_KEY=re_your_key
CONTACT_RECEIVER_EMAIL=your-inbox@example.com
CONTACT_FROM_EMAIL=Portfolio Contact <contact@your-verified-domain.com>
```

The sender domain must be verified with the email provider. Do not prefix these variables with `NEXT_PUBLIC_` and never commit their values. Without these variables, the form should show a clear setup message and the direct email link remains available.

## Notes on project claims

The portfolio describes the linked repositories as prototypes and coursework where that is their current scope. In particular:
- ReliefLink's role selector is a demo interface; production authentication and per-record server authorization are not implemented.
- VerifAI searches a curated portal catalogue; it is not a web crawler and does not verify every statement on linked pages.
- Project Phoenix uses demonstration authentication and browser-first state; it is not a production student-information system.
- PriviaChat is a UI prototype, not a production encrypted messaging service.
- Face-recognition attendance code handles biometric sample data and must not be used without consent.

## Repository structure

```text
.
├── app/
│   ├── api/contact/route.ts
│   ├── projects/[slug]/page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
├── data/
├── lib/
├── public/
│   ├── Gaurav_Agarwal_Resume.pdf
│   └── favicon.svg
├── package.json
└── README.md
```

## Browser screenshots

These are Chromium/Playwright captures from the running Next.js portfolio. They include the updated featured-project data and Project Phoenix case-study page.

**Portfolio home**

![Gaurav Agarwal portfolio home](docs/screenshots/01-portfolio-home.png)

**Featured projects**

![Portfolio featured projects](docs/screenshots/02-featured-projects.png)

**Project Phoenix detail page**

![Project Phoenix portfolio case study](docs/screenshots/03-project-phoenix-details.png)

**Contact section**

![Portfolio contact section](docs/screenshots/04-contact-section.png)

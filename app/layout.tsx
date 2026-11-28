import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gaurav Agarwal | Software Developer | Backend & Full-Stack Engineer",
  description:
    "Portfolio of Gaurav Agarwal, MCA student at Alliance University, Bengaluru (Class of 2026). Aspiring software developer passionate about backend engineering, full-stack systems, Java, Python, and scalable applications.",
  keywords: [
    "Gaurav Agarwal",
    "Gaurav Agarwal Software Developer",
    "Full Stack Developer Portfolio",
    "Backend Developer",
    "Java Developer",
    "Python Developer",
    "MCA Student Alliance University",
    "Software Engineer Portfolio Bengaluru",
    "ReliefLink India",
    "VerifAI"
  ],
  authors: [{ name: "Gaurav Agarwal", url: "https://github.com/gauravagarwa1" }],
  creator: "Gaurav Agarwal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gauravagarwal.dev",
    title: "Gaurav Agarwal | Software Developer | Backend & Full-Stack Engineer",
    description:
      "Explore the portfolio, projects, skills, and experience of Gaurav Agarwal — MCA student at Alliance University specializing in backend systems and full-stack software development.",
    siteName: "Gaurav Agarwal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurav Agarwal | Software Developer",
    description:
      "Building scalable solutions through code. Aspiring software developer specializing in backend and full-stack engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0f19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var saved = localStorage.getItem('theme');
                if (saved === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#fafafa] dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 min-h-screen selection:bg-violet-600 selection:text-white transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}

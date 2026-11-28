import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gaurav Agarwal | Software Developer | Backend & Full-Stack Engineer",
  description:
    "Portfolio of Gaurav Agarwal, MCA student at Alliance University, Bengaluru. Aspiring software developer passionate about backend engineering, full-stack systems, Java, Python, and scalable applications.",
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
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#090d16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className="font-sans antialiased bg-[#090d16] text-slate-100 selection:bg-violet-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}

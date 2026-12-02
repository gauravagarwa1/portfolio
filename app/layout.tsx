import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://gauravagarwa1.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gaurav Agarwal | Software Developer Portfolio",
  description:
    "Portfolio of Gaurav Agarwal, MCA student at Alliance University, Bengaluru. Explore full-stack prototypes, backend applications, data projects, and software development work.",
  keywords: [
    "Gaurav Agarwal",
    "Gaurav Agarwal Software Developer",
    "Software Developer Portfolio",
    "Full Stack Developer",
    "Backend Developer",
    "Java Developer",
    "Python Developer",
    "MCA Student Alliance University",
    "Software Portfolio Bengaluru",
    "ReliefLink India",
    "Project Phoenix",
    "VerifAI",
  ],
  authors: [{ name: "Gaurav Agarwal", url: "https://github.com/gauravagarwa1" }],
  creator: "Gaurav Agarwal",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Gaurav Agarwal | Software Developer Portfolio",
    description:
      "Explore Gaurav Agarwal's projects, skills, education, and experience in software development.",
    siteName: "Gaurav Agarwal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurav Agarwal | Software Developer",
    description:
      "Explore software projects, technical skills, and development work by Gaurav Agarwal.",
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

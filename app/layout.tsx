import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alhassans-portfolio.vercel.app"),
  title: "Alhassan | Full-Stack Developer & Distributed Systems Engineer",
  description: "Explore the professional portfolio of Alhassan, showcasing high-performance distributed storage engines, open-source Next.js contributions, and full-stack web applications.",
  keywords: [
    "Alhassan", 
    "Full-Stack Developer", 
    "Distributed Systems", 
    "Next.js Portfolio", 
    "TypeScript", 
    "React", 
    "Node.js", 
    "Rust", 
    "ScaleStore",
    "Tailwind CSS"
  ],
  authors: [{ name: "Alhassan" }],
  creator: "Alhassan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alhassans-portfolio.vercel.app",
    title: "Alhassan | Full-Stack Developer & Distributed Systems Engineer",
    description: "Explore the professional portfolio of Alhassan, showcasing high-performance distributed storage engines, open-source Next.js contributions, and full-stack web applications.",
    siteName: "Alhassan Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alhassan Portfolio - Full-Stack Developer & Distributed Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alhassan | Full-Stack Developer & Distributed Systems Engineer",
    description: "Explore the professional portfolio of Alhassan, showcasing high-performance distributed storage engines, open-source Next.js contributions, and full-stack web applications.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};


export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background-dark text-text-primary selection:bg-accent selection:text-background-dark font-sans">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow pt-24 pb-16">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}

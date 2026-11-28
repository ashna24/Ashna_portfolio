import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashna Faisal | AI Engineering & Machine Learning",
  description:
    "Portfolio of Ashna Faisal: AI engineering, machine learning and intelligent systems. Building intelligent systems that turn complex problems into practical solutions.",
};

export const viewport: Viewport = {
  themeColor: "#F7F9FC",
  width: "device-width",
  initialScale: 1,
};

// Marks the intro as pending before first paint so content doesn't flash. Skipped for reduced motion.
const introScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='pending'}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

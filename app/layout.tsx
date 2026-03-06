import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "P V Sonali - Full Stack Developer Portfolio",
  description: "Full Stack Developer specializing in building scalable web applications with React, Node.js, and modern technologies. Student at The Apollo University.",
  keywords: ["Full Stack Developer", "Web Developer", "React", "Node.js", "Portfolio", "P V Sonali"],
  authors: [{ name: "P V Sonali" }],
  creator: "P V Sonali",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pvsonali.vercel.app",
    title: "P V Sonali - Full Stack Developer",
    description: "Full Stack Developer passionate about building modern web applications",
    siteName: "P V Sonali Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "P V Sonali - Full Stack Developer",
    description: "Full Stack Developer passionate about building modern web applications",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

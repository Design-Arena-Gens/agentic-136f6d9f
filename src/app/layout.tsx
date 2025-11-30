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
  title: "Vaarta Studio | AI Companion for Primary Teachers in India",
  description:
    "Generate NEP-aligned lesson sparks, visual storyboards, and bilingual kids ebooks tailored for Indian classrooms across grades 1-5.",
  keywords: [
    "primary teacher resources",
    "Indian classroom AI",
    "lesson plan generator",
    "visual storytelling for kids",
    "bilingual ebook creator",
  ],
  openGraph: {
    title: "Vaarta Studio — Creative AI for Indian Primary Teachers",
    description:
      "Craft joyful lesson plans, visual stories, and printable kids ebooks with inclusive, NEP-aligned prompts.",
    url: "https://agentic-136f6d9f.vercel.app",
    siteName: "Vaarta Studio",
  },
  metadataBase: new URL("https://agentic-136f6d9f.vercel.app"),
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

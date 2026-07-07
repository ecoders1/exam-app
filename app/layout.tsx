import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import BottomNav from "@/components/layout/BottomNav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EEE – Ethiopia Exit Exam",
  description:
    "Prepare for Ethiopia Exit Exams for free. Practice questions, mock exams, and study materials for all departments.",
  keywords: [
    "Ethiopia Exit Exam",
    "EEE",
    "Ethiopian university exit exam",
    "free exam prep",
    "practice questions",
  ],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "EEE",
  },
  openGraph: {
    title: "EEE – Ethiopia Exit Exam",
    description: "Prepare for Ethiopia Exit Exams for free.",
    type: "website",
    locale: "en_ET",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F47AF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body>
        {/* pb-16 on mobile gives space above the fixed bottom nav */}
        <div className="pb-16 md:pb-0">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}

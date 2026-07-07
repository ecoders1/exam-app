import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiTutorClient from "@/components/ai-tutor/AiTutorClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Tutor – EEE Ethiopia Exit Exam",
  description:
    "Ask the AI Tutor anything about your exit exam subjects. Get instant explanations, hints, and study tips.",
};

export default function AiTutorPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <AiTutorClient />
      <Footer />
    </main>
  );
}

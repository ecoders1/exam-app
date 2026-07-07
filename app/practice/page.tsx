import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PracticeClient from "@/components/practice/PracticeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice Exams – EEE Ethiopia Exit Exam",
  description:
    "Take timed practice exams for any department of the Ethiopia Exit Exam.",
};

export default function PracticePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <PracticeClient />
      <Footer />
    </main>
  );
}

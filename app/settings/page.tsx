import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SettingsClient from "@/components/settings/SettingsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings – EEE Ethiopia Exit Exam",
  description: "Customize your EEE experience — theme, notifications, and AI Tutor settings.",
};

export default function SettingsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <SettingsClient />
      <Footer />
    </main>
  );
}

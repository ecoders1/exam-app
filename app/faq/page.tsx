import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ – EEE Ethiopia Exit Exam",
  description: "Frequently asked questions about the EEE platform.",
};

const faqs = [
  {
    q: "What is the Ethiopia Exit Exam (EEE)?",
    a: "The Ethiopia Exit Exam is a standardized national exam that university graduates must pass to receive their degree. It tests core knowledge in their field of study.",
  },
  {
    q: "Is this platform really free?",
    a: "Yes, 100% free. No subscriptions, no hidden fees, no paywalls. Our mission is to make quality exam prep accessible to every Ethiopian student.",
  },
  {
    q: "Does it work offline?",
    a: "Yes! EEE is a Progressive Web App (PWA). After your first visit, install it on your device and use it without an internet connection.",
  },
  {
    q: "How do I install it on my phone?",
    a: 'On mobile, open the site in Chrome or Safari, then tap the "Add to Home Screen" option. On desktop, look for the install icon in your browser\'s address bar.',
  },
  {
    q: "How accurate are the practice questions?",
    a: "Our questions are sourced from past EEE exams and aligned with the official curriculum. We continually update and expand the question bank.",
  },
  {
    q: "Which departments are supported?",
    a: "Currently: Natural Science, Social Science, Engineering, Business & Economics, Health Sciences, Agriculture, Law, and Education. More are being added.",
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-brand-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="flex-1 py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="card">
              <h2 className="text-base font-semibold text-gray-900 mb-2">
                {q}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

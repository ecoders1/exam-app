import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About – EEE Ethiopia Exit Exam",
  description:
    "Learn about EEE, the free Ethiopia Exit Exam preparation platform for university students.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-brand-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold">About EEE</h1>
          <p className="text-blue-100 text-lg">
            A free, offline-ready exam prep platform for Ethiopian students.
          </p>
        </div>
      </section>

      <section className="flex-1 py-16 px-4 bg-gray-50">
        <article className="max-w-3xl mx-auto prose prose-lg">
          <div className="card space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed">
                EEE (Ethiopia Exit Exam) is a free platform built to help
                Ethiopian university students prepare for their final exit
                exams. We believe quality education resources should be
                accessible to everyone, regardless of economic background.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                What We Offer
              </h2>
              <ul className="space-y-2 text-gray-600">
                <li>✅ Thousands of practice questions across 8+ departments</li>
                <li>✅ Full-length, timed mock exams</li>
                <li>✅ Subject-specific study materials</li>
                <li>✅ Works offline with PWA technology</li>
                <li>✅ Responsive design for mobile, tablet, and desktop</li>
                <li>✅ 100% free – no paywalls, no subscriptions</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Why It&apos;s Free
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Education is the foundation of progress. By providing free,
                quality exam prep materials, we hope to level the playing field
                and empower every Ethiopian student to succeed.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Built by Students, for Students
              </h2>
              <p className="text-gray-600 leading-relaxed">
                This platform was created by developers and educators who
                understand the challenges of the Ethiopia Exit Exam firsthand.
                We&apos;re committed to continuously improving the platform
                based on student feedback.
              </p>
            </div>
          </div>
        </article>
      </section>

      <Footer />
    </main>
  );
}

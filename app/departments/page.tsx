import Link from "next/link";
import { departments } from "@/data/departments";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Departments – EEE Ethiopia Exit Exam",
  description: "Browse all exam departments and select your field of study.",
};

export default function DepartmentsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-brand-primary text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Browse Departments
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Choose your department to access targeted practice questions and
            mock exams.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="flex-1 py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {departments.map((dept) => (
            <Link
              key={dept.slug}
              href={`/departments/${dept.slug}`}
              className="card group flex flex-col gap-3 hover:scale-[1.02] transition-transform duration-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${dept.bgColor}`}
                aria-hidden="true"
              >
                {dept.emoji}
              </div>
              <div>
                <h2 className="text-base font-semibold text-gray-900 group-hover:text-brand-primary transition-colors">
                  {dept.name}
                </h2>
                <p className="text-sm text-gray-500 mt-1">{dept.description}</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
                <span className="text-xs text-gray-400">
                  {dept.questionCount} questions
                </span>
                <span className="text-xs font-medium text-brand-primary group-hover:underline">
                  Start →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

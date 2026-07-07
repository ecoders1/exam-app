import Link from "next/link";
import { ArrowRight, GraduationCap, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-hero-gradient text-white"
      aria-labelledby="hero-heading"
    >
      {/* Decorative background shapes */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/3 blur-3xl" />
      </div>

      {/* Ethiopian flag stripe accent at top */}
      <div
        className="flex h-1.5 w-full"
        role="presentation"
        aria-hidden="true"
      >
        <div className="flex-1 bg-ethiopia-green" />
        <div className="flex-1 bg-ethiopia-yellow" />
        <div className="flex-1 bg-ethiopia-red" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium">
            <Star
              className="w-4 h-4 text-ethiopia-yellow fill-ethiopia-yellow"
              aria-hidden="true"
            />
            Free for All Ethiopian Students
          </div>

          {/* Main heading */}
          <div className="space-y-3">
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight"
            >
              <span className="block">EEE</span>
              <span className="block text-ethiopia-yellow">
                Ethiopia Exit Exam
              </span>
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-white/90">
              Prepare for Ethiopia Exit Exams for Free
            </p>
          </div>

          {/* Sub-description */}
          <p className="text-base sm:text-lg text-white/75 max-w-xl mx-auto leading-relaxed">
            Access thousands of practice questions, full mock exams, and
            department-specific study materials — completely free, available
            offline.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/learn"
              className="btn-accent w-full sm:w-auto text-base px-8 py-3.5 rounded-xl shadow-lg"
            >
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
              Start Learning
            </Link>

            <Link
              href="/practice"
              className="btn-secondary w-full sm:w-auto text-base px-8 py-3.5 rounded-xl bg-white/10 text-white border-white/30 hover:bg-white/20"
            >
              Practice Exams
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>

            <Link
              href="/departments"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl
                text-white font-semibold text-base border border-white/20
                hover:bg-white/10 active:scale-95 transition-all duration-200
                focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              Browse Departments
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

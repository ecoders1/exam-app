import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section
      className="py-20 bg-hero-gradient text-white"
      aria-labelledby="cta-heading"
    >
      {/* Ethiopian flag stripe */}
      <div className="flex h-1.5 w-full mb-0 -mt-1.5" aria-hidden="true">
        <div className="flex-1 bg-ethiopia-green" />
        <div className="flex-1 bg-ethiopia-yellow" />
        <div className="flex-1 bg-ethiopia-red" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 pt-6">
        <div className="space-y-4">
          <h2
            id="cta-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Ready to ace your{" "}
            <span className="text-ethiopia-yellow">Exit Exam?</span>
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Join thousands of Ethiopian students preparing smarter. It&apos;s
            free, offline-ready, and built for you.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/learn"
            className="btn-accent w-full sm:w-auto text-base px-8 py-3.5"
          >
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
            Start Learning Now
          </Link>
          <Link
            href="/practice"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl
              text-white font-semibold text-base border-2 border-white/40
              hover:bg-white/10 active:scale-95 transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-white/30"
          >
            Practice Exams
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { departments } from "@/data/departments";

export default function DepartmentsSection() {
  const featured = departments.slice(0, 6);

  return (
    <section
      className="py-20 bg-gray-50"
      id="departments"
      aria-labelledby="departments-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="text-brand-primary font-semibold text-sm uppercase tracking-widest">
              Departments
            </span>
            <h2
              id="departments-heading"
              className="text-3xl sm:text-4xl font-bold text-gray-900"
            >
              Browse by Department
            </h2>
            <p className="text-gray-500">
              Questions and materials tailored to your field of study.
            </p>
          </div>
          <Link
            href="/departments"
            className="flex items-center gap-1.5 text-brand-primary font-semibold text-sm hover:underline shrink-0"
          >
            View All Departments
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Department cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((dept) => (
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
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-brand-primary transition-colors">
                  {dept.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1 leading-snug">
                  {dept.description}
                </p>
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
      </div>
    </section>
  );
}

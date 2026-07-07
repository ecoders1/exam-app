import { notFound } from "next/navigation";
import Link from "next/link";
import { departments } from "@/data/departments";
import { questions } from "@/data/questions";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dept = departments.find((d) => d.slug === params.slug);
  if (!dept) return {};
  return {
    title: `${dept.name} – EEE Ethiopia Exit Exam`,
    description: dept.description,
  };
}

export default function DepartmentDetailPage({ params }: Props) {
  const dept = departments.find((d) => d.slug === params.slug);
  if (!dept) notFound();

  const deptQuestions = questions.filter(
    (q) => q.departmentSlug === params.slug
  );

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-brand-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${dept.bgColor} mb-4`}
            aria-hidden="true"
          >
            {dept.emoji}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{dept.name}</h1>
          <p className="text-blue-100 text-lg">{dept.description}</p>
          <p className="text-blue-200 text-sm">{dept.questionCount} questions available</p>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-12 px-4 bg-gray-50 flex-1">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Subjects</h2>
            <div className="flex flex-wrap gap-3">
              {dept.subjects.map((subject) => (
                <span
                  key={subject}
                  className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={`/practice?dept=${dept.slug}`}
              className="btn-primary text-center"
            >
              Practice Questions
            </Link>
            <Link
              href={`/learn?dept=${dept.slug}`}
              className="btn-secondary text-center"
            >
              Start Learning
            </Link>
          </div>

          {/* Sample questions */}
          {deptQuestions.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Sample Questions
              </h2>
              <ol className="space-y-4">
                {deptQuestions.map((q, i) => (
                  <li key={q.id} className="card">
                    <p className="font-medium text-gray-800 mb-3">
                      {i + 1}. {q.text}
                    </p>
                    <ul className="space-y-1">
                      {q.options.map((opt, idx) => (
                        <li
                          key={idx}
                          className={`text-sm px-3 py-1.5 rounded-lg ${
                            idx === q.correctIndex
                              ? "bg-green-50 text-green-700 font-medium"
                              : "text-gray-600"
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}. {opt}
                        </li>
                      ))}
                    </ul>
                    {q.explanation && (
                      <p className="mt-3 text-xs text-gray-500 italic">
                        💡 {q.explanation}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

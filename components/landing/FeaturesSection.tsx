import {
  BookOpen,
  ClipboardList,
  WifiOff,
  BarChart3,
  Timer,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Structured Study Materials",
    description:
      "Organized by department and subject, aligned with the official EEE curriculum.",
    color: "bg-blue-50 text-brand-primary",
  },
  {
    icon: ClipboardList,
    title: "Full Mock Exams",
    description:
      "Simulate real exam conditions with timed, full-length practice tests for every department.",
    color: "bg-green-50 text-brand-secondary",
  },
  {
    icon: WifiOff,
    title: "Works Offline",
    description:
      "Install as a PWA and study anywhere — no internet connection needed after first load.",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    icon: BarChart3,
    title: "Track Your Progress",
    description:
      "See your scores, weak areas, and improvement over time with detailed analytics.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Timer,
    title: "Timed Practice",
    description:
      "Practice under exam-like time pressure to build speed and confidence before the real test.",
    color: "bg-red-50 text-brand-danger",
  },
  {
    icon: ShieldCheck,
    title: "Free & Trusted",
    description:
      "No paywalls, no hidden fees. Built specifically for Ethiopian university students.",
    color: "bg-teal-50 text-teal-600",
  },
];

export default function FeaturesSection() {
  return (
    <section
      className="py-20 bg-gray-50"
      id="features"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-brand-primary font-semibold text-sm uppercase tracking-widest">
            Why EEE?
          </span>
          <h2
            id="features-heading"
            className="text-3xl sm:text-4xl font-bold text-gray-900"
          >
            Everything you need to pass
          </h2>
          <p className="text-gray-500 text-lg">
            A complete preparation platform designed around how the Ethiopia
            Exit Exam actually works.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="card group hover:scale-[1.02] transition-transform duration-200"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}
              >
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

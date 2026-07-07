import Link from "next/link";
import { BookOpen, Github, Twitter } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Start Learning", href: "/learn" },
    { label: "Practice Exams", href: "/practice" },
    { label: "Browse Departments", href: "/departments" },
  ],
  Resources: [
    { label: "About EEE", href: "/about" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "FAQ", href: "/faq" },
  ],
  Departments: [
    { label: "Natural Science", href: "/departments/natural-science" },
    { label: "Social Science", href: "/departments/social-science" },
    { label: "Engineering", href: "/departments/engineering" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-brand-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-xl text-white">EEE</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Ethiopia Exit Exam – Free preparation platform for Ethiopian
              university students. Study smarter, pass with confidence.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white font-semibold mb-4">{heading}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} EEE – Ethiopia Exit Exam. Free for all
            students.
          </p>
          <div className="flex items-center gap-4">
            {/* Ethiopian flag color bar */}
            <div className="flex rounded overflow-hidden h-2 w-16" aria-hidden="true">
              <div className="flex-1 bg-ethiopia-green" />
              <div className="flex-1 bg-ethiopia-yellow" />
              <div className="flex-1 bg-ethiopia-red" />
            </div>
            <span className="text-xs text-gray-500">Made in Ethiopia 🇪🇹</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

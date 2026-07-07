"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";

const navLinks = [
  { label: "Home",        href: "/"            },
  { label: "Departments", href: "/departments" },
  { label: "Exams",       href: "/practice"    },
  { label: "AI Tutor",    href: "/ai-tutor"    },
  { label: "About",       href: "/about"       },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand-primary rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors">
              <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-xl text-brand-primary tracking-tight">
              EEE
            </span>
          </Link>

          {/* Desktop nav — hidden on mobile (bottom nav handles it) */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-gray-600 font-medium hover:text-brand-primary hover:bg-blue-50 transition-all duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/practice" className="btn-primary text-sm px-5 py-2">
              Start Exam
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

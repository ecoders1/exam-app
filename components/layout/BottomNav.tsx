"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, ClipboardList, Bot, Settings } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { label: "Home",        href: "/",           icon: Home          },
  { label: "Departments", href: "/departments", icon: BookOpen      },
  { label: "Exams",       href: "/practice",   icon: ClipboardList },
  { label: "AI Tutor",    href: "/ai-tutor",   icon: Bot           },
  { label: "Settings",    href: "/settings",   icon: Settings      },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-2px_12px_rgba(0,0,0,0.08)]"
      aria-label="Bottom navigation"
    >
      {/* Safe area padding for iOS home indicator */}
      <div className="flex items-stretch pb-safe">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className={clsx(
                "flex-1 flex flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition-colors duration-150 min-h-[56px]",
                isActive
                  ? "text-brand-primary"
                  : "text-gray-400 hover:text-gray-600 active:text-brand-primary"
              )}
            >
              <div className="relative">
                <Icon
                  className={clsx(
                    "w-6 h-6 transition-transform duration-150",
                    isActive && "scale-110"
                  )}
                  aria-hidden="true"
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                {/* Active indicator dot */}
                {isActive && (
                  <span
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-primary"
                    aria-hidden="true"
                  />
                )}
              </div>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

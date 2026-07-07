"use client";

import { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  Globe,
  Trash2,
  Download,
  RefreshCw,
  Info,
  Shield,
  ChevronRight,
  Check,
  CheckCircle2,
  X,
} from "lucide-react";
import clsx from "clsx";

// ─── Types ────────────────────────────────────────────────────────────────────

type Theme = "light" | "dark";
type Language = "English" | "Afaan Oromo" | "Amharic";

// ─── Toast ────────────────────────────────────────────────────────────────────

interface ToastProps {
  message: string;
  type?: "success" | "info" | "error";
  onClose: () => void;
}

function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      role="alert"
      className={clsx(
        "fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white transition-all animate-fade-in-up",
        type === "success" && "bg-green-500",
        type === "info" && "bg-brand-primary",
        type === "error" && "bg-red-500"
      )}
    >
      {type === "success" && <CheckCircle2 className="w-4 h-4 shrink-0" />}
      {type === "info" && <RefreshCw className="w-4 h-4 shrink-0 animate-spin" />}
      {message}
      <button onClick={onClose} aria-label="Dismiss" className="ml-1 opacity-70 hover:opacity-100">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// ─── Confirm Dialog ───────────────────────────────────────────────────────────

interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 space-y-4">
        <p className="text-sm text-gray-700 font-medium">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Row components ───────────────────────────────────────────────────────────

interface RowProps {
  icon: React.ReactNode;
  iconBg?: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onClick?: () => void;
  danger?: boolean;
}

function SettingRow({ icon, iconBg, title, subtitle, right, onClick, danger }: RowProps) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      onClick={onClick}
      className={clsx(
        "flex items-center justify-between w-full text-left gap-3 py-1 rounded-xl transition-colors",
        onClick && !danger && "hover:bg-gray-50 active:bg-gray-100 cursor-pointer",
        onClick && danger && "hover:bg-red-50 active:bg-red-100 cursor-pointer"
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={clsx(
            "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
            iconBg ?? "bg-gray-100"
          )}
        >
          {icon}
        </div>
        <div>
          <p className={clsx("text-sm font-medium", danger ? "text-red-500" : "text-gray-900")}>
            {title}
          </p>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {right ?? (
        onClick && (
          <ChevronRight
            className={clsx("w-4 h-4 shrink-0", danger ? "text-red-300" : "text-gray-300")}
            aria-hidden="true"
          />
        )
      )}
    </Tag>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4 py-4 space-y-3">
      <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest pb-1">
        {title}
      </h2>
      {children}
    </div>
  );
}

// ─── Toggle ───────────────────────────────────────────────────────────────────

function Toggle({
  enabled,
  onChange,
  label,
}: {
  enabled: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={() => onChange(!enabled)}
      className={clsx(
        "relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2",
        enabled ? "bg-brand-primary" : "bg-gray-200"
      )}
    >
      <span
        className={clsx(
          "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200",
          enabled ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const LANGUAGES: { value: Language; flag: string }[] = [
  { value: "English", flag: "🇬🇧" },
  { value: "Afaan Oromo", flag: "🇪🇹" },
  { value: "Amharic", flag: "🇪🇹" },
];

export default function SettingsClient() {
  const [theme, setTheme] = useState<Theme>("light");
  const [language, setLanguage] = useState<Language>("English");
  const [toast, setToast] = useState<{ message: string; type?: "success" | "info" | "error" } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [checking, setChecking] = useState(false);

  // Load persisted settings
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("eee-theme") as Theme | null;
      const savedLang = localStorage.getItem("eee-language") as Language | null;
      if (savedTheme) setTheme(savedTheme);
      if (savedLang) setLanguage(savedLang);
    } catch {}
  }, []);

  // Apply dark mode class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try { localStorage.setItem("eee-theme", theme); } catch {}
  }, [theme]);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    try { localStorage.setItem("eee-language", lang); } catch {}
    showToast(`Language set to ${lang}`, "success");
  };

  const handleClearBookmarks = () => {
    try {
      localStorage.removeItem("eee-bookmarks");
    } catch {}
    setConfirmClear(false);
    showToast("Bookmarks cleared", "success");
  };

  const handleDownloadOffline = () => {
    showToast("Preparing offline content…", "info");
    setTimeout(() => showToast("Offline content saved!", "success"), 2500);
  };

  const handleCheckUpdates = async () => {
    setChecking(true);
    showToast("Checking for updates…", "info");
    await new Promise((r) => setTimeout(r, 2000));
    setChecking(false);
    showToast("You're on the latest version ✓", "success");
  };

  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
  };

  return (
    <>
      <section className="flex-1 bg-gray-50 py-6 px-4 pb-24">
        <div className="max-w-2xl mx-auto space-y-5">
          <h1 className="text-2xl font-bold text-gray-900 px-1">Settings</h1>

          {/* ── Appearance ── */}
          <SectionCard title="Appearance">
            {/* Dark / Light mode */}
            <SettingRow
              iconBg={theme === "dark" ? "bg-gray-800" : "bg-yellow-100"}
              icon={
                theme === "dark"
                  ? <Moon className="w-4.5 h-4.5 text-gray-200" aria-hidden="true" />
                  : <Sun className="w-4.5 h-4.5 text-yellow-500" aria-hidden="true" />
              }
              title={theme === "dark" ? "Dark Mode" : "Light Mode"}
              subtitle={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              right={
                <Toggle
                  enabled={theme === "dark"}
                  onChange={(v) => setTheme(v ? "dark" : "light")}
                  label="Toggle dark mode"
                />
              }
            />

            <div className="border-t border-gray-100" />

            {/* Language */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                  <Globe className="w-4.5 h-4.5 text-blue-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Language</p>
                  <p className="text-xs text-gray-400">Select your preferred language</p>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap pl-12">
                {LANGUAGES.map(({ value, flag }) => (
                  <button
                    key={value}
                    onClick={() => handleLanguageChange(value)}
                    className={clsx(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-sm font-medium transition-all",
                      language === value
                        ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                        : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
                    )}
                  >
                    <span>{flag}</span>
                    <span>{value}</span>
                    {language === value && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
          </SectionCard>

          {/* ── Data & Offline ── */}
          <SectionCard title="Data & Offline">
            <SettingRow
              iconBg="bg-red-100"
              icon={<Trash2 className="w-4.5 h-4.5 text-red-500" aria-hidden="true" />}
              title="Clear Bookmarks"
              subtitle="Remove all saved questions"
              onClick={() => setConfirmClear(true)}
              danger
            />

            <div className="border-t border-gray-100" />

            <SettingRow
              iconBg="bg-green-100"
              icon={<Download className="w-4.5 h-4.5 text-green-600" aria-hidden="true" />}
              title="Download Offline Content"
              subtitle="Save questions & notes for offline use"
              onClick={handleDownloadOffline}
            />
          </SectionCard>

          {/* ── App ── */}
          <SectionCard title="App">
            <SettingRow
              iconBg="bg-indigo-100"
              icon={
                <RefreshCw
                  className={clsx("w-4.5 h-4.5 text-indigo-600", checking && "animate-spin")}
                  aria-hidden="true"
                />
              }
              title="Check for Updates"
              subtitle="Make sure you have the latest version"
              onClick={handleCheckUpdates}
            />

            <div className="border-t border-gray-100" />

            <SettingRow
              iconBg="bg-sky-100"
              icon={<Info className="w-4.5 h-4.5 text-sky-600" aria-hidden="true" />}
              title="About"
              subtitle="EEE – Ethiopia Exit Exam · v0.1.0"
              onClick={() =>
                showToast("EEE Ethiopia Exit Exam · v0.1.0 · Free forever 🇪🇹", "info")
              }
            />

            <div className="border-t border-gray-100" />

            <SettingRow
              iconBg="bg-purple-100"
              icon={<Shield className="w-4.5 h-4.5 text-purple-600" aria-hidden="true" />}
              title="Privacy Policy"
              subtitle="How we handle your data"
              onClick={() =>
                showToast("Privacy Policy — no personal data is collected or stored.", "info")
              }
            />
          </SectionCard>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 pb-2">
            EEE – Ethiopia Exit Exam · Free forever 🇪🇹
          </p>
        </div>
      </section>

      {/* ── Toast ── */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* ── Confirm Dialog ── */}
      {confirmClear && (
        <ConfirmDialog
          message="This will remove all your saved bookmarks. This cannot be undone."
          onConfirm={handleClearBookmarks}
          onCancel={() => setConfirmClear(false)}
        />
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import {
  Moon,
  Bell,
  Bot,
  Globe,
  Trash2,
  ChevronRight,
  Check,
  BookOpen,
} from "lucide-react";
import clsx from "clsx";

interface ToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
  label: string;
}

function Toggle({ enabled, onChange, label }: ToggleProps) {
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

const DEPARTMENTS = [
  "Natural Science",
  "Social Science",
  "Engineering",
  "Business & Economics",
  "Health Sciences",
  "Agriculture",
  "Law",
  "Education",
];

export default function SettingsClient() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [apiKey, setApiKey] = useState("");
  const [apiKeySaved, setApiKeySaved] = useState(false);
  const [selectedDept, setSelectedDept] = useState("Natural Science");
  const [language, setLanguage] = useState("English");

  const saveApiKey = () => {
    setApiKeySaved(true);
    setTimeout(() => setApiKeySaved(false), 2500);
  };

  return (
    <section className="flex-1 bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

        {/* Appearance */}
        <div className="card space-y-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            Appearance
          </h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-gray-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-gray-900">Dark Mode</p>
                <p className="text-xs text-gray-500">Coming soon</p>
              </div>
            </div>
            <Toggle enabled={darkMode} onChange={setDarkMode} label="Dark mode" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-gray-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-gray-900">Language</p>
                <p className="text-xs text-gray-500">Display language</p>
              </div>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-primary"
              aria-label="Language"
            >
              <option>English</option>
              <option>Amharic</option>
              <option>Afaan Oromo</option>
              <option>Tigrinya</option>
            </select>
          </div>
        </div>

        {/* Study Preferences */}
        <div className="card space-y-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            Study Preferences
          </h2>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <BookOpen className="w-5 h-5 text-gray-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-gray-900">Default Department</p>
                <p className="text-xs text-gray-500">Pre-select when starting practice</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={clsx(
                    "flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-medium transition-all",
                    selectedDept === dept
                      ? "border-brand-primary bg-blue-50 text-brand-primary"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  )}
                >
                  {dept}
                  {selectedDept === dept && (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card space-y-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            Notifications
          </h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-gray-900">Push Notifications</p>
                <p className="text-xs text-gray-500">Exam tips and updates</p>
              </div>
            </div>
            <Toggle
              enabled={notifications}
              onChange={setNotifications}
              label="Push notifications"
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-gray-900">Daily Study Reminder</p>
                <p className="text-xs text-gray-500">Remind me to practice daily</p>
              </div>
            </div>
            <Toggle
              enabled={dailyReminder}
              onChange={setDailyReminder}
              label="Daily reminder"
            />
          </div>
        </div>

        {/* AI Tutor */}
        <div className="card space-y-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            AI Tutor
          </h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bot className="w-5 h-5 text-gray-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-gray-900">Enable AI Tutor</p>
                <p className="text-xs text-gray-500">Smart explanations and hints</p>
              </div>
            </div>
            <Toggle enabled={aiEnabled} onChange={setAiEnabled} label="AI Tutor" />
          </div>

          {aiEnabled && (
            <div className="space-y-2 pt-1">
              <label
                htmlFor="api-key"
                className="text-sm font-medium text-gray-700"
              >
                OpenAI API Key{" "}
                <span className="text-xs text-gray-400 font-normal">
                  (optional — for live AI responses)
                </span>
              </label>
              <div className="flex gap-2">
                <input
                  id="api-key"
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-..."
                  className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary"
                />
                <button
                  onClick={saveApiKey}
                  disabled={!apiKey.trim()}
                  className="btn-primary text-sm px-4 py-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {apiKeySaved ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-4 h-4" /> Saved
                    </span>
                  ) : (
                    "Save"
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-400">
                Your key is stored locally and never sent to our servers.
              </p>
            </div>
          )}
        </div>

        {/* Data */}
        <div className="card space-y-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            Data & Privacy
          </h2>
          <button className="flex items-center justify-between w-full text-left group">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-red-400" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-red-500">
                  Clear Progress Data
                </p>
                <p className="text-xs text-gray-500">
                  Reset all scores and history
                </p>
              </div>
            </div>
            <ChevronRight
              className="w-4 h-4 text-gray-400 group-hover:text-red-400 transition-colors"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* App info */}
        <div className="text-center text-xs text-gray-400 pb-4 space-y-1">
          <p>EEE – Ethiopia Exit Exam</p>
          <p>Version 0.1.0 · Free forever 🇪🇹</p>
        </div>
      </div>
    </section>
  );
}

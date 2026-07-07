"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  ChevronDown,
  BookOpen,
  ListChecks,
  AlignLeft,
  Footprints,
  Languages,
} from "lucide-react";
import clsx from "clsx";

// ─── Types ───────────────────────────────────────────────────────────────────

type Mode = "explain" | "mcq" | "summarize" | "stepbystep" | "translate";
type TranslateLang = "oromo" | "amharic" | "both";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: Mode;
}

// ─── Config ──────────────────────────────────────────────────────────────────

const MODES: { value: Mode; label: string; icon: React.ReactNode; placeholder: string }[] = [
  {
    value: "explain",
    label: "Explain",
    icon: <BookOpen className="w-3.5 h-3.5" />,
    placeholder: "e.g. Explain Operating Systems, Explain Database Normalization…",
  },
  {
    value: "mcq",
    label: "Generate MCQs",
    icon: <ListChecks className="w-3.5 h-3.5" />,
    placeholder: "e.g. Database Normalization, Newton's Laws, Contract Law…",
  },
  {
    value: "summarize",
    label: "Summarize",
    icon: <AlignLeft className="w-3.5 h-3.5" />,
    placeholder: "Paste notes or type a topic to summarize…",
  },
  {
    value: "stepbystep",
    label: "Step by Step",
    icon: <Footprints className="w-3.5 h-3.5" />,
    placeholder: "e.g. How does TCP handshake work? Solve this question…",
  },
  {
    value: "translate",
    label: "Translate",
    icon: <Languages className="w-3.5 h-3.5" />,
    placeholder: "Type text in English, Afaan Oromo, or Amharic…",
  },
];

const SUGGESTED_PROMPTS: { text: string; mode: Mode; lang?: TranslateLang }[] = [
  { text: "Explain Operating Systems", mode: "explain" },
  { text: "Explain Database Normalization", mode: "explain" },
  { text: "Generate MCQs on Computer Networks", mode: "mcq" },
  { text: "Explain Newton's Laws step by step", mode: "stepbystep" },
  { text: "Summarize DNA Replication", mode: "summarize" },
  { text: "Translate: What is photosynthesis?", mode: "translate", lang: "amharic" },
  { text: "Translate: Explain supply and demand", mode: "translate", lang: "oromo" },
  { text: "Generate MCQs on Contract Law", mode: "mcq" },
];

const LANG_OPTIONS: { value: TranslateLang; label: string; flag: string }[] = [
  { value: "oromo", label: "Afaan Oromo", flag: "🇪🇹" },
  { value: "amharic", label: "Amharic (አማርኛ)", flag: "🇪🇹" },
  { value: "both", label: "Both languages", flag: "🌍" },
];

// ─── Markdown-lite renderer ──────────────────────────────────────────────────
// Renders **bold**, `code`, numbered lists, bullet lists, and line breaks.

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    // Numbered list
    const numMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      return (
        <div key={i} className="flex gap-2 my-0.5">
          <span className="font-semibold text-brand-primary shrink-0">{numMatch[1]}.</span>
          <span>{inlineFormat(numMatch[2])}</span>
        </div>
      );
    }
    // Bullet list
    const bulletMatch = line.match(/^[-•*]\s+(.*)/);
    if (bulletMatch) {
      return (
        <div key={i} className="flex gap-2 my-0.5">
          <span className="text-brand-primary shrink-0 mt-0.5">•</span>
          <span>{inlineFormat(bulletMatch[1])}</span>
        </div>
      );
    }
    // Empty line → spacer
    if (line.trim() === "") return <div key={i} className="h-2" />;
    // Normal line
    return <div key={i}>{inlineFormat(line)}</div>;
  });
}

function inlineFormat(text: string) {
  // Split on **bold**, `code`, or ✅ markers
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`"))
      return <code key={i} className="bg-gray-100 text-brand-primary px-1 rounded text-xs font-mono">{part.slice(1, -1)}</code>;
    return <span key={i}>{part}</span>;
  });
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function AiTutorClient() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "👋 Hi! I'm your EEE AI Tutor.\n\nI can **explain topics**, **generate MCQs**, **summarize notes**, walk through problems **step by step**, and **translate** between English, Afaan Oromo, and Amharic.\n\nWhat would you like to study today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<Mode>("explain");
  const [translateLang, setTranslateLang] = useState<TranslateLang>("amharic");
  const [isLoading, setIsLoading] = useState(false);
  const [showModeMenu, setShowModeMenu] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const currentMode = MODES.find((m) => m.value === mode)!;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = inputRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 128) + "px";
  }, [input]);

  const sendMessage = async (text: string, overrideMode?: Mode, overrideLang?: TranslateLang) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const activeMode = overrideMode ?? mode;
    const activeLang = overrideLang ?? translateLang;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
      mode: activeMode,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          mode: activeMode,
          language: activeMode === "translate" ? activeLang : undefined,
        }),
      });

      const data = await res.json();
      const content =
        data.content ??
        data.error ??
        "Sorry, something went wrong. Please try again.";

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "assistant", content },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "⚠️ Network error. Please check your connection and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const modeBadgeColor: Record<Mode, string> = {
    explain: "bg-blue-100 text-blue-700",
    mcq: "bg-purple-100 text-purple-700",
    summarize: "bg-green-100 text-green-700",
    stepbystep: "bg-orange-100 text-orange-700",
    translate: "bg-teal-100 text-teal-700",
  };

  return (
    <section className="flex-1 flex flex-col bg-gray-50 min-h-0">
      {/* ── Header ── */}
      <div className="bg-brand-primary text-white px-4 py-4 shrink-0">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">AI Tutor</h1>
            <p className="text-blue-100 text-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              Explain · MCQs · Summarize · Translate
            </p>
          </div>
        </div>
      </div>

      {/* ── Suggested prompts (shown only at start) ── */}
      {messages.length <= 1 && (
        <div className="max-w-3xl mx-auto w-full px-4 pt-4 shrink-0">
          <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
            Try asking…
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((p) => (
              <button
                key={p.text}
                onClick={() => {
                  setMode(p.mode);
                  if (p.lang) setTranslateLang(p.lang);
                  sendMessage(p.text, p.mode, p.lang);
                }}
                className="text-xs px-3 py-1.5 rounded-full border border-brand-primary/30 text-brand-primary bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                {p.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-4 py-4 min-h-0">
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={clsx(
                "flex gap-2.5",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
              )}

              <div className="max-w-[82%] flex flex-col gap-1">
                {/* Mode badge for user messages */}
                {msg.role === "user" && msg.mode && (
                  <div className="flex justify-end">
                    <span
                      className={clsx(
                        "text-[10px] font-medium px-2 py-0.5 rounded-full",
                        modeBadgeColor[msg.mode]
                      )}
                    >
                      {MODES.find((m) => m.value === msg.mode)?.label}
                    </span>
                  </div>
                )}

                <div
                  className={clsx(
                    "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-brand-primary text-white rounded-tr-sm"
                      : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-sm"
                  )}
                >
                  {msg.role === "assistant" ? (
                    <div className="space-y-0.5">{renderMarkdown(msg.content)}</div>
                  ) : (
                    <span className="whitespace-pre-wrap">{msg.content}</span>
                  )}
                </div>
              </div>

              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-gray-600" aria-hidden="true" />
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex gap-2.5 justify-start">
              <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1 items-center h-4">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* ── Input area ── */}
      <div className="border-t border-gray-200 bg-white px-4 pt-3 pb-4 shrink-0">
        <div className="max-w-3xl mx-auto space-y-2">

          {/* Mode selector row */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Mode dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowModeMenu((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors text-gray-700"
                aria-label="Select mode"
              >
                {currentMode.icon}
                <span>{currentMode.label}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {showModeMenu && (
                <div className="absolute bottom-full mb-1 left-0 bg-white border border-gray-200 rounded-xl shadow-lg z-20 min-w-[170px] overflow-hidden">
                  {MODES.map((m) => (
                    <button
                      key={m.value}
                      onClick={() => {
                        setMode(m.value);
                        setShowModeMenu(false);
                        inputRef.current?.focus();
                      }}
                      className={clsx(
                        "w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-50 transition-colors text-left",
                        mode === m.value ? "text-brand-primary font-semibold bg-blue-50" : "text-gray-700"
                      )}
                    >
                      {m.icon}
                      {m.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language selector — only visible in translate mode */}
            {mode === "translate" && (
              <div className="flex items-center gap-1">
                {LANG_OPTIONS.map((l) => (
                  <button
                    key={l.value}
                    onClick={() => setTranslateLang(l.value)}
                    className={clsx(
                      "text-xs px-2.5 py-1.5 rounded-lg border transition-colors",
                      translateLang === l.value
                        ? "bg-brand-primary text-white border-brand-primary"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {l.flag} {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Textarea + send */}
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={currentMode.placeholder}
              rows={1}
              className="flex-1 resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition max-h-32 overflow-y-auto"
              aria-label="Message input"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-[10px] text-gray-400">
            Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>

      {/* Close mode menu on outside click */}
      {showModeMenu && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setShowModeMenu(false)}
          aria-hidden="true"
        />
      )}
    </section>
  );
}

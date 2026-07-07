"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Sparkles, BookOpen } from "lucide-react";
import clsx from "clsx";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_PROMPTS = [
  "Explain Newton's laws of motion",
  "What is the matching principle in accounting?",
  "Summarize the Battle of Adwa",
  "How does photosynthesis work?",
  "What are the types of contracts in law?",
  "Explain supply and demand curves",
];

const PLACEHOLDER_RESPONSES: Record<string, string> = {
  default:
    "I'm your EEE AI Tutor! I can help explain concepts, solve problems, and guide your exam preparation across all departments. What would you like to study today?\n\n*(Note: Full AI responses require an API key — connect one in Settings to unlock live answers.)*",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("newton") || lower.includes("motion"))
    return "**Newton's Three Laws of Motion:**\n\n1. **Inertia** — An object at rest stays at rest, and an object in motion stays in motion unless acted on by an external force.\n\n2. **F = ma** — Force equals mass times acceleration. The acceleration of an object depends on its mass and the net force applied.\n\n3. **Action-Reaction** — For every action, there is an equal and opposite reaction.\n\nThese are foundational for Physics in the Natural Science exit exam. Would you like practice questions on this topic?";
  if (lower.includes("matching") || lower.includes("accounting"))
    return "**The Matching Principle** in accounting states that expenses should be recognized in the same accounting period as the revenues they helped generate.\n\nFor example: if you pay salespeople commission in December for sales made in December, that expense is recorded in December — matched to the revenue earned that month.\n\nThis is a key concept for the Business & Economics exit exam. Want me to give you a practice MCQ on this?";
  if (lower.includes("adwa") || lower.includes("battle"))
    return "**The Battle of Adwa (March 1, 1896)** was a decisive Ethiopian victory over Italian colonial forces.\n\n**Key facts:**\n- Emperor Menelik II led Ethiopian forces\n- Italy was attempting to establish a protectorate over Ethiopia under the Treaty of Wuchale\n- Ethiopia's victory made it the first African nation to defeat a European colonial power in a major battle\n- It preserved Ethiopian independence and became a symbol of African resistance\n\nThis is a major topic in the Social Science exit exam.";
  if (lower.includes("photosynthesis"))
    return "**Photosynthesis** is the process by which plants convert light energy into chemical energy.\n\n**Equation:**\n`6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂`\n\n**Two stages:**\n1. **Light-dependent reactions** (in thylakoids) — capture light energy, split water, produce ATP and NADPH\n2. **Calvin cycle / Light-independent** (in stroma) — uses ATP and NADPH to fix CO₂ into glucose\n\nKey topic for Biology in the Natural Science exam.";
  return PLACEHOLDER_RESPONSES.default;
}

export default function AiTutorClient() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "👋 Hi! I'm your EEE AI Tutor. Ask me anything about your exit exam subjects — Physics, Chemistry, History, Accounting, Law, and more. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate response delay
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: getBotResponse(trimmed),
    };
    setIsTyping(false);
    setMessages((prev) => [...prev, botMsg]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <section className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-brand-primary text-white px-4 py-5">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">AI Tutor</h1>
            <p className="text-blue-100 text-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              Powered by EEE · Always free
            </p>
          </div>
        </div>
      </div>

      {/* Suggested prompts */}
      {messages.length <= 1 && (
        <div className="max-w-3xl mx-auto w-full px-4 pt-4">
          <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
            Suggested questions
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="text-xs px-3 py-1.5 rounded-full border border-brand-primary/30 text-brand-primary bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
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
              <div
                className={clsx(
                  "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                  msg.role === "user"
                    ? "bg-brand-primary text-white rounded-tr-sm"
                    : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-sm"
                )}
              >
                {msg.content}
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-gray-600" aria-hidden="true" />
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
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

      {/* Input bar */}
      <div className="border-t border-gray-200 bg-white px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your exam subjects..."
            rows={1}
            className="flex-1 resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition max-h-32 overflow-y-auto"
            aria-label="Message input"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
            className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-400 mt-2">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </section>
  );
}

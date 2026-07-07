import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

const SYSTEM_PROMPT = `You are an expert AI Tutor for Ethiopian university exit exam students. 
You help students across all departments including Computer Science, Engineering, Medicine, Law, Business, and more.

Your capabilities:
- Explain academic concepts clearly and in depth (e.g., "Explain Operating Systems", "Explain Database Normalization")
- Generate Multiple Choice Questions (MCQs) with 4 options (A–D) and clearly mark the correct answer
- Explain difficult exam questions step by step with reasoning
- Summarize lecture notes or topics concisely
- Translate content between English ↔ Afaan Oromo and English ↔ Amharic

Formatting rules:
- Use **bold** for key terms and headings
- Use numbered lists for steps
- Use bullet points for features/facts
- For MCQs: format as A) B) C) D) with "✅ Correct Answer: X" on a new line
- For translations: show original and translated text clearly labeled
- Be concise but thorough
- Always be encouraging and supportive`;

export async function POST(req: NextRequest) {
  try {
    const { message, mode, language } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }

    // Build the user prompt based on mode
    let userPrompt = message;

    if (mode === "mcq") {
      userPrompt = `Generate 5 MCQs (Multiple Choice Questions) about: ${message}. 
Format each question with 4 options (A, B, C, D) and mark the correct answer.`;
    } else if (mode === "summarize") {
      userPrompt = `Summarize the following topic concisely for exam preparation: ${message}`;
    } else if (mode === "stepbystep") {
      userPrompt = `Explain this step by step in a way that's easy to understand for an exam student: ${message}`;
    } else if (mode === "translate") {
      if (language === "oromo") {
        userPrompt = `Translate the following text between English and Afaan Oromo. If the text is in English, translate to Afaan Oromo. If in Afaan Oromo, translate to English. Show both the original and the translation clearly labeled.\n\nText: ${message}`;
      } else if (language === "amharic") {
        userPrompt = `Translate the following text between English and Amharic. If the text is in English, translate to Amharic (using Ethiopic script). If in Amharic, translate to English. Show both the original and the translation clearly labeled.\n\nText: ${message}`;
      } else {
        userPrompt = `Translate the following to both Afaan Oromo and Amharic:\n\n${message}`;
      }
    }
    // default mode = "explain" — use message as-is

    if (!GEMINI_API_KEY) {
      // Graceful fallback when no API key is configured
      return NextResponse.json({
        content: `⚠️ **AI Tutor not configured**\n\nTo enable live AI responses, add your **GEMINI_API_KEY** to the environment variables.\n\n1. Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey)\n2. Add it to your \`.env.local\` file:\n\`\`\`\nGEMINI_API_KEY=your_key_here\n\`\`\`\n3. Restart the dev server\n\nYour question was: *${message}*`,
      });
    }

    const response = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: userPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Gemini API error:", err);
      return NextResponse.json(
        { error: "AI service error. Please try again." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Sorry, I couldn't generate a response. Please try again.";

    return NextResponse.json({ content });
  } catch (err) {
    console.error("AI Tutor route error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

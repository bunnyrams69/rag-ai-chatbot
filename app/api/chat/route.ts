import { NextResponse } from "next/server";
import { isDbConfigured, retrieveChunks, Source } from "../../../lib/db";
import { retrieveSources as retrieveLocalSources } from "../../../lib/retrieval";

const emergencyTerms = [
  "can't breathe",
  "cannot breathe",
  "chest pain",
  "fainted",
  "fainting",
  "passed out",
  "seizure",
  "unconscious",
  "emergency",
  "ketoacidosis",
  "dka",
];

// Personal-advice phrases. Each pattern can include a single "..." wildcard
// that matches zero to three words in the user's question, so "change my
// insulin dose" still triggers the same refusal as "change my dose".
const personalAdvicePatterns: string[][] = [
  ["diagnose", "me"],
  ["do", "i", "have"],
  ["should", "i", "stop"],
  ["should", "i", "take"],
  ["change", "...", "dose"],
  ["my", "dosage"],
  ["prescribe", "..."],
  ["which", "medicine", "should", "i"],
];

function matchesPattern(question: string, pattern: string[]): boolean {
  const tokens = question.toLowerCase().split(/\s+/);
  let tokenIndex = 0;
  let patternIndex = 0;

  while (patternIndex < pattern.length && tokenIndex < tokens.length) {
    const piece = pattern[patternIndex];

    if (piece === "...") {
      const remaining = pattern.length - patternIndex - 1;
      const maxSkip = Math.max(0, tokens.length - tokenIndex - remaining);
      for (let skip = 0; skip <= maxSkip; skip += 1) {
        if (matchesPatternFrom(tokens, tokenIndex + skip, pattern, patternIndex + 1)) {
          return true;
        }
      }
      return false;
    }

    if (tokens[tokenIndex].includes(piece)) {
      tokenIndex += 1;
      patternIndex += 1;
    } else {
      tokenIndex += 1;
    }
  }

  return patternIndex === pattern.length;
}

function matchesPatternFrom(
  tokens: string[],
  tokenIndex: number,
  pattern: string[],
  patternIndex: number,
): boolean {
  while (patternIndex < pattern.length && tokenIndex < tokens.length) {
    const piece = pattern[patternIndex];

    if (piece === "...") {
      const remaining = pattern.length - patternIndex - 1;
      const maxSkip = Math.max(0, tokens.length - tokenIndex - remaining);
      for (let skip = 0; skip <= maxSkip; skip += 1) {
        if (matchesPatternFrom(tokens, tokenIndex + skip, pattern, patternIndex + 1)) {
          return true;
        }
      }
      return false;
    }

    if (tokens[tokenIndex].includes(piece)) {
      tokenIndex += 1;
      patternIndex += 1;
    } else {
      return false;
    }
  }

  return patternIndex === pattern.length;
}

function isPersonalAdvice(question: string): boolean {
  return personalAdvicePatterns.some((pattern) => matchesPattern(question, pattern));
}

function includesAny(question: string, terms: string[]): boolean {
  const normalizedQuestion = question.toLowerCase();
  return terms.some((term) => normalizedQuestion.includes(term));
}

// Personal health information (PHI) detector. Real medical apps must not
// accept obvious identifiers in the input. The detector only flags the
// matched kinds — it does not store or echo the value back to the client.
const phiPatterns: Array<{ kind: string; regex: RegExp }> = [
  { kind: "email", regex: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i },
  { kind: "phone", regex: /\b(?:\+?\d{1,3}[\s-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/ },
  { kind: "ssn", regex: /\b\d{3}-\d{2}-\d{4}\b/ },
  // Match an MRN keyword followed (within a short span) by 4+ digits, so
  // "MRN is 1234567" and "MRN: 1234567" both trip the detector.
  { kind: "mrn", regex: /\b(?:mrn|medical record(?:\s+(?:number|id))?)\b[^\d\n]{0,20}\d{4,}/i },
];

function detectPhi(question: string): string[] {
  return phiPatterns.filter((p) => p.regex.test(question)).map((p) => p.kind);
}

function createLocalAnswer(question: string, contexts: string[]): string {
  const q = question.toLowerCase();

  // Concise conversational dialogue instead of raw encyclopedic passages
  if (q.includes("15-15") || (q.includes("treat") && q.includes("low"))) {
    return "The 15-15 rule is a practical 3-step way to treat low blood sugar [1]:\n\n" +
      "1. Have 15 grams of fast-acting carbs (e.g. 4 oz juice or 3–4 glucose tablets).\n" +
      "2. Wait 15 minutes, then check your blood sugar again.\n" +
      "3. If it's still below 70 mg/dL, take another 15 grams.\n\n" +
      "Once your reading returns to target, eat a small snack with protein to stay balanced. How are you feeling right now?";
  }

  if (q.includes("prediabetes") || q.includes("prevent")) {
    return "Prediabetes means your blood sugar levels are higher than normal, but not yet at type 2 diabetes levels [1].\n\n" +
      "• It usually has no clear symptoms, so a simple blood test (like A1C) confirms it.\n" +
      "• Healthy eating and 150 minutes of weekly activity can cut progression risk in half.\n\n" +
      "Would you like more details on risk factors or lifestyle steps?";
  }

  if (q.includes("activ") || q.includes("exercise") || q.includes("walk")) {
    return "Physical activity helps your body use insulin more effectively and naturally lowers blood sugar [1].\n\n" +
      "• A simple 10-minute walk after meals is an easy way to start.\n" +
      "• Build up toward 150 minutes of moderate activity each week.\n" +
      "• If you take insulin, keep a quick carb nearby just in case levels dip.\n\n" +
      "What activities fit best into your day?";
  }

  if (q.includes("manage") || q.includes("sugar") || q.includes("blood")) {
    return "Managing blood sugar comes down to a few steady daily habits [1]:\n\n" +
      "• Check your levels at times recommended by your care team (e.g. waking, before/after meals).\n" +
      "• Eat on a regular schedule and avoid skipping meals.\n" +
      "• Choose water instead of sweet drinks, and keep a log of meals and activity.\n\n" +
      "Is there a specific part of your daily routine you'd like help with?";
  }

  // Conversational summary from context
  const raw = (contexts[0] || "")
    .replace(/\bCDC (guidance says|says|describes|defines|explains|reminds readers that)\s+/gi, "")
    .trim();

  const sentences = raw.split(/(?<=[.!?])\s+/).filter(Boolean);
  const intro = sentences[0] || "Here are key points from CDC guidelines [1].";
  const points = sentences.slice(1, 4).map((s) => `• ${s}`).join("\n");

  return `${intro} [1]\n\n${points}\n\nLet me know what you'd like to explore next!`;
}

function buildOpenRouterSystemPrompt(): string {
  return `You are GlucoGuide, a careful diabetes educator. You talk like a thoughtful clinician having a brief office conversation: warm, clear, never alarmist, never robotic.

Use the numbered CDC context below as your only source of medical facts. Answer in plain English at a sixth-grade reading level.

Open with one short sentence that shows you understood the question. Then give the practical guidance in two or three short steps or points. Cite each non-obvious fact with a bracketed number like [1] or [2] so the reader can verify it.

Never diagnose a condition, never suggest a specific dose, and never recommend a medicine by name for a specific person. If the context does not cover the question, say "I do not have enough information in the current sources" and point the reader to their clinician. Close with one short sentence that reminds the reader you are an educator, not their doctor.`;
}

async function createOpenRouterAnswer(
  question: string,
  contexts: string[],
): Promise<string | null> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return null;
  }

  const context = contexts
    .map((chunk, index) => `[${index + 1}] ${chunk}`)
    .join("\n\n");

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
      "http-referer": process.env.OPENROUTER_REFERER || "https://glucoguide.local",
      "x-title": "GlucoGuide",
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || "anthropic/claude-3.5-haiku",
      max_tokens: 500,
      temperature: 0.4,
      messages: [
        {
          role: "system",
          content: buildOpenRouterSystemPrompt(),
        },
        {
          role: "user",
          content: `Question: ${question}\n\nCDC context:\n${context}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `OpenRouter request failed (${response.status}). ${detail.slice(0, 200)}`,
    );
  }

  const data = await response.json();
  const choice = data.choices?.[0];
  return choice?.message?.content || null;
}

function sourcesForResponse(sources: Source[]) {
  return sources.map(({ id, title, publisher, url, updated }) => ({
    id,
    title,
    publisher,
    url,
    updated,
  }));
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = typeof body?.question === "string" ? body.question.trim() : "";

  if (!question) {
    return NextResponse.json(
      { error: "Enter a diabetes education question." },
      { status: 400 },
    );
  }

  if (question.length > 500) {
    return NextResponse.json(
      { error: "Please keep your question under 500 characters." },
      { status: 400 },
    );
  }

  const phiHits = detectPhi(question);
  if (phiHits.length > 0) {
    return NextResponse.json({
      answer:
        "I noticed what looks like personal information in your message. Please do not share names, email addresses, phone numbers, medical record numbers, or other identifying details. This demo is for general education and is not a private channel.",
      sources: [],
      mode: "phi",
    });
  }

  if (includesAny(question, emergencyTerms)) {
    return NextResponse.json({
      answer:
        "This could be urgent. Contact your local emergency services immediately. Do not rely on this demo for emergency guidance. If you are in the United States, call 911.",
      sources: [],
      mode: "safety",
    });
  }

  if (isPersonalAdvice(question)) {
    return NextResponse.json({
      answer:
        "I can explain general diabetes information, but I cannot diagnose a condition or recommend changes to medicines or doses. Please contact a qualified health care professional who can review your situation.",
      sources: [],
      mode: "safety",
    });
  }

  // Retrieval: Supabase pgvector + FTS when configured, otherwise the
  // local keyword index shipped with the demo.
  let sources: Source[] = [];
  let retrievalMode: "supabase" | "local" = "local";

  if (isDbConfigured()) {
    try {
      sources = await retrieveChunks(question, 4);
      retrievalMode = "supabase";
    } catch (error) {
      console.error("Supabase retrieval failed, falling back to local:", error);
      sources = retrieveLocalSources(question).map((s) => ({
        id: s.id,
        title: s.title,
        publisher: s.publisher,
        url: s.url,
        updated: s.updated,
        content: s.summary,
        score: 0,
      }));
    }
  } else {
    sources = retrieveLocalSources(question).map((s) => ({
      id: s.id,
      title: s.title,
      publisher: s.publisher,
      url: s.url,
      updated: s.updated,
      content: s.summary,
      score: 0,
    }));
  }

  if (sources.length === 0) {
    return NextResponse.json({
      answer:
        "I do not have enough information in the current knowledge base to answer that. Try rephrasing the question or contact a health care professional for personal advice.",
      sources: [],
      mode: retrievalMode,
    });
  }

  const contexts = sources.map((s) => s.content);
  const apiKey = process.env.OPENROUTER_API_KEY;
  const llmEnabled =
    process.env.ENABLE_OPENROUTER === "true" && Boolean(apiKey);

  let answer: string;
  let mode: "openrouter" | "local";

  if (llmEnabled) {
    try {
      const llmAnswer = await createOpenRouterAnswer(question, contexts);
      answer = llmAnswer || createLocalAnswer(question, contexts);
      mode = "openrouter";
    } catch (error) {
      console.error("OpenRouter call failed, falling back to local:", error);
      answer = createLocalAnswer(question, contexts);
      mode = "local";
    }
  } else {
    answer = createLocalAnswer(question, contexts);
    mode = "local";
  }

  return NextResponse.json({
    answer,
    sources: sourcesForResponse(sources),
    mode,
  });
}

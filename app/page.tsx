"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  updated: string;
};

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  content: string;
  time: string;
  sources?: Source[];
};

function formatCurrentTime(): string {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const starterPrompts = [
  "What are simple ways to manage blood sugar?",
  "What is the 15-15 rule for low blood sugar?",
  "How can physical activity help with diabetes?",
  "What is prediabetes?",
];

const initialMessage: ChatMessage = {
  id: 1,
  role: "assistant",
  content:
    "Hello! I am GlucoGuide. Ask me any question about diabetes, blood sugar, or lifestyle habits. I provide conversational answers grounded in CDC guidelines with sources cited below.",
  time: "Just now",
};

// Clean clinical inline SVG icons (16-18px, 1.5 stroke)
function ShieldIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function AssistantEmblem() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v16m-8-8h16" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const conversationEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function askQuestion(value: string) {
    const cleanQuestion = value.trim();

    if (!cleanQuestion || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: cleanQuestion,
      time: formatCurrentTime(),
    };

    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: cleanQuestion }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The assistant could not answer.");
      }

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: data.answer,
          time: formatCurrentTime(),
          sources: data.sources,
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred. Please try again.",
          time: formatCurrentTime(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void askQuestion(question);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-mark">
              <AssistantEmblem />
            </div>
            <div className="brand-text">
              <span className="eyebrow">Diabetes Education</span>
              <h1>GlucoGuide</h1>
            </div>
          </div>

          <div className="side-card">
            <p className="side-card-label">Curated CDC Reference</p>
            <h2>Conversational guidance with citations</h2>
            <p>
              Ask questions directly. The assistant responds with concise, actionable
              points from verified public CDC documents.
            </p>
          </div>
        </div>

        <div className="side-footer">
          <div className="status-row">
            <span className="status-dot" aria-hidden="true" />
            <span>Local retrieval active</span>
          </div>
          <p>Keyword search enabled</p>
          <a href="/for-platforms">
            Embed in your platform →
          </a>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Interactive Dialogue</p>
            <h2>Chat with GlucoGuide</h2>
          </div>
          <span className="source-badge">
            <ShieldIcon />
            CDC curated library
          </span>
        </header>

        <div className="notice" role="alert">
          <strong>Educational discussion only.</strong>
          <span>
            Do not share personal identifying information. For medical diagnoses, dose adjustments,
            or emergencies, consult your clinician or call emergency services.
          </span>
        </div>

        {/* Conversational Stream: Back-and-forth chat between user and assistant */}
        <div className="conversation" aria-live="polite">
          {messages.map((message) => {
            const isUser = message.role === "user";
            return (
              <div
                className={`chat-row ${isUser ? "chat-row-user" : "chat-row-assistant"}`}
                key={message.id}
              >
                {!isUser && (
                  <div className="chat-avatar" aria-hidden="true">
                    <AssistantEmblem />
                  </div>
                )}
                {isUser && (
                  <div className="chat-avatar chat-avatar-user" aria-hidden="true">
                    <UserIcon />
                  </div>
                )}

                <div className="chat-bubble-group">
                  <span className={`chat-sender-label ${isUser ? "timestamp-user" : "timestamp-assistant"}`}>
                    {isUser ? "You" : "GlucoGuide"}
                  </span>
                  <div className={`chat-bubble ${isUser ? "bubble-user" : "bubble-assistant"}`}>
                    <p className="bubble-text">{message.content}</p>

                    {message.sources && message.sources.length > 0 && (
                      <div className="bubble-sources">
                        <span className="bubble-sources-label">Referenced CDC sources:</span>
                        <div className="bubble-sources-chips">
                          {message.sources.map((source, index) => (
                            <a
                              className="source-chip"
                              href={source.url}
                              key={source.id}
                              rel="noreferrer"
                              target="_blank"
                            >
                              <span className="source-chip-num num">[{index + 1}]</span>
                              <span className="source-chip-title">{source.title}</span>
                              <ExternalLinkIcon />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <span className={`chat-timestamp ${isUser ? "timestamp-user" : "timestamp-assistant"}`}>
                    {message.time}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="chat-row chat-row-assistant">
              <div className="chat-avatar" aria-hidden="true">
                <AssistantEmblem />
              </div>
              <div className="chat-bubble-group">
                <span className="chat-sender-label">GlucoGuide</span>
                <div className="typing-bubble">
                  <div className="typing" aria-label="GlucoGuide is thinking">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={conversationEndRef} />
        </div>

        <div className="composer-area">
          {/* Quick topic suggestion chips */}
          <div className="prompt-grid">
            {starterPrompts.map((prompt) => (
              <button
                className="prompt-chip"
                key={prompt}
                onClick={() => void askQuestion(prompt)}
                type="button"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="composer" onSubmit={handleSubmit}>
            <input
              aria-label="Ask a diabetes education question"
              maxLength={500}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask a question about blood sugar, diet, or guidelines..."
              value={question}
            />
            <button disabled={!question.trim() || isLoading} type="submit">
              <span>Send</span>
              <SendIcon />
            </button>
          </form>
          <p className="composer-hint">
            For sudden severe symptoms, contact local emergency services immediately.
          </p>
        </div>
      </section>
    </main>
  );
}

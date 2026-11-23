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
  safety?: boolean;
};

function formatCurrentTime(): string {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const initialMessage: ChatMessage = {
  id: 1,
  role: "assistant",
  content:
    "Hello! I am GlucoGuide. Ask me any diabetes education question. Responses are conversational and grounded in verified CDC guidelines.",
  time: "Just now",
};

const starterPrompts = [
  "What are simple ways to manage blood sugar?",
  "What is the 15-15 rule for low blood sugar?",
  "How can physical activity help with diabetes?",
  "What is prediabetes?",
];

function AssistantEmblem() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v16m-8-8h16" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export default function EmbedPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollerRef.current;
    if (node) {
      node.scrollTop = node.scrollHeight;
    }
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
          safety: data.mode === "safety",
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
          safety: true,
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
    <main className="embed-shell">
      <header className="embed-header">
        <div className="embed-brand">
          <AssistantEmblem />
        </div>
        <div className="embed-title">
          <strong>GlucoGuide</strong>
          <small>Diabetes education · CDC references</small>
        </div>
      </header>

      <div className="embed-notice">
        <strong>General education only.</strong>
        <span>Do not enter personal health information or urgent symptoms.</span>
      </div>

      <div className="embed-conversation" ref={scrollerRef} aria-live="polite">
        {messages.map((message) => {
          const isUser = message.role === "user";
          return message.safety ? (
            <div className="embed-safety" key={message.id} role="alert">
              <strong>{isUser ? "Notice" : "Clinical Guidance"}</strong>
              {message.content}
            </div>
          ) : (
            <article
              className={`embed-message ${isUser ? "user" : "assistant"}`}
              key={message.id}
            >
              <div className="embed-avatar" aria-hidden="true">
                {isUser ? <UserIcon /> : <AssistantEmblem />}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <div className="embed-bubble">
                  {message.content}
                  {message.sources && message.sources.length > 0 && (
                    <div className="embed-sources">
                      <p className="embed-sources-title">CDC References</p>
                      {message.sources.map((source, index) => (
                        <a
                          className="embed-source"
                          href={source.url}
                          key={source.id}
                          rel="noreferrer"
                          target="_blank"
                        >
                          <span className="num">[{index + 1}]</span>
                          <span>{source.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <span
                  style={{
                    fontSize: 10,
                    color: "var(--text-muted)",
                    alignSelf: isUser ? "flex-end" : "flex-start",
                    padding: "0 4px",
                  }}
                >
                  {message.time}
                </span>
              </div>
            </article>
          );
        })}

        {isLoading && (
          <div className="embed-message assistant">
            <div className="embed-avatar" aria-hidden="true">
              <AssistantEmblem />
            </div>
            <div className="embed-bubble">
              <div className="typing" aria-label="Loading response">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="embed-composer">
        {messages.length === 1 && (
          <div className="prompt-grid" style={{ marginBottom: 4 }}>
            {starterPrompts.map((prompt) => (
              <button
                className="prompt-chip"
                key={prompt}
                onClick={() => void askQuestion(prompt)}
                type="button"
                style={{ fontSize: 11.5, padding: "4px 8px" }}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        <form className="embed-form" onSubmit={handleSubmit}>
          <input
            aria-label="Ask a diabetes education question"
            maxLength={500}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about diabetes guidance..."
            value={question}
          />
          <button disabled={!question.trim() || isLoading} type="submit">
            Ask
          </button>
        </form>
        <p className="embed-hint">
          For acute symptoms, contact emergency medical services immediately.
        </p>
      </div>
    </main>
  );
}

"use client";

import { FormEvent, useState } from "react";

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
  sources?: Source[];
};

const starterPrompts = [
  "What are simple ways to manage blood sugar?",
  "What does the CDC say about low blood sugar?",
  "How can physical activity help with diabetes?",
  "What is prediabetes?",
];

const initialMessage: ChatMessage = {
  id: 1,
  role: "assistant",
  content:
    "Hi, I am GlucoGuide. Ask me a general diabetes education question. I use a small set of curated CDC sources and show the references behind each answer.",
};

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function askQuestion(value: string) {
    const cleanQuestion = value.trim();

    if (!cleanQuestion || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: cleanQuestion,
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
              : "Something went wrong. Please try again.",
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
            <div className="brand-mark">G</div>
            <div>
              <p className="eyebrow">DIABETES EDUCATION</p>
              <h1>GlucoGuide</h1>
            </div>
          </div>

          <div className="side-card">
            <p className="side-card-label">PORTFOLIO MVP</p>
            <h2>Grounded answers, visible sources.</h2>
            <p>
              A medical RAG demonstration built around a curated CDC knowledge
              base.
            </p>
          </div>
        </div>

        <div className="side-footer">
          <div className="status-row">
            <span className="status-dot" />
            <span>Local retrieval mode</span>
          </div>
          <p>No API spending is enabled.</p>
          <a
            href="/for-platforms"
            style={{
              color: "#8aa7d9",
              textDecoration: "underline",
              fontSize: 12,
            }}
          >
            Embed in your platform →
          </a>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">EDUCATIONAL ASSISTANT</p>
            <h2>Ask about diabetes basics</h2>
          </div>
          <span className="source-badge">CDC source library</span>
        </header>

        <div className="notice">
          <strong>General education only.</strong>
          <span>
            Do not share personal health information. This demo does not
            diagnose conditions or replace a clinician.
          </span>
        </div>

        <div className="conversation" aria-live="polite">
          {messages.map((message) => (
            <article
              className={`message ${message.role}`}
              key={message.id}
            >
              <div className="avatar">
                {message.role === "assistant" ? "G" : "Y"}
              </div>
              <div className="message-body">
                <p className="message-label">
                  {message.role === "assistant" ? "GlucoGuide" : "You"}
                </p>
                <p className="message-text">{message.content}</p>

                {message.sources && message.sources.length > 0 && (
                  <div className="sources">
                    <p className="sources-title">Sources used</p>
                    {message.sources.map((source, index) => (
                      <a
                        className="source-link"
                        href={source.url}
                        key={source.id}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>{index + 1}</span>
                        <div>
                          <strong>{source.title}</strong>
                          <small>
                            {source.publisher} · Updated {source.updated}
                          </small>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}

          {isLoading && (
            <article className="message assistant">
              <div className="avatar">G</div>
              <div className="message-body">
                <p className="message-label">GlucoGuide</p>
                <div className="typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </article>
          )}
        </div>

        <div className="composer-area">
          {messages.length === 1 && (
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
          )}

          <form className="composer" onSubmit={handleSubmit}>
            <input
              aria-label="Ask a diabetes education question"
              maxLength={500}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask a diabetes education question..."
              value={question}
            />
            <button disabled={!question.trim() || isLoading} type="submit">
              Ask
            </button>
          </form>
          <p className="composer-hint">
            For urgent symptoms, contact local emergency services immediately.
          </p>
        </div>
      </section>
    </main>
  );
}

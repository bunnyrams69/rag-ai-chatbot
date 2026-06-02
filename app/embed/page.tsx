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
  sources?: Source[];
  safety?: boolean;
};

const initialMessage: ChatMessage = {
  id: 1,
  role: "assistant",
  content:
    "Hi, I'm GlucoGuide. Ask me a general diabetes education question. Answers are grounded in CDC sources and every reply shows its references.",
};

const starterPrompts = [
  "What are simple ways to manage blood sugar?",
  "What is the 15-15 rule for low blood sugar?",
  "How can physical activity help with diabetes?",
  "What is prediabetes?",
];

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
              : "Something went wrong. Please try again.",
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
        <div className="embed-brand">G</div>
        <div className="embed-title">
          <strong>GlucoGuide</strong>
          <small>Diabetes education · CDC sources</small>
        </div>
      </header>

      <div className="embed-notice">
        <strong>General education only.</strong>
        <span>Do not share personal health information.</span>
      </div>

      <div className="embed-conversation" ref={scrollerRef} aria-live="polite">
        {messages.map((message) =>
          message.safety ? (
            <div className="embed-safety" key={message.id}>
              <strong>{message.role === "user" ? "Notice" : "GlucoGuide"}</strong>
              {message.content}
            </div>
          ) : (
            <article
              className={`embed-message ${message.role}`}
              key={message.id}
            >
              <div className="embed-avatar">
                {message.role === "assistant" ? "G" : "Y"}
              </div>
              <div className="embed-bubble">
                {message.content}
                {message.sources && message.sources.length > 0 && (
                  <div className="embed-sources">
                    <p className="embed-sources-title">Sources</p>
                    {message.sources.map((source, index) => (
                      <a
                        className="embed-source"
                        href={source.url}
                        key={source.id}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>{index + 1}</span>
                        <span>{source.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ),
        )}

        {isLoading && (
          <div className="embed-message assistant">
            <div className="embed-avatar">G</div>
            <div className="embed-bubble">
              <div className="embed-typing">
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

        <form className="embed-form" onSubmit={handleSubmit}>
          <input
            aria-label="Ask a diabetes education question"
            maxLength={500}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about diabetes…"
            value={question}
          />
          <button disabled={!question.trim() || isLoading} type="submit">
            Ask
          </button>
        </form>
        <p className="embed-hint">
          For urgent symptoms, contact local emergency services immediately.
        </p>
      </div>
    </main>
  );
}

"use client";

import { useMemo, useRef, useState } from "react";

import { assistantProfile } from "@/lib/assistant-profile";
import type { AssistantReference, ChatMessage } from "@/lib/chat";

type AssistantTurn = {
  id: string;
  text: string;
  references: AssistantReference[];
};

type ChatShellProps = {
  initialPrompts: string[];
};

const starterMessage = `${assistantProfile.assistantName} is built for nursing students. Ask it to explain concepts, quiz you, build care-plan logic, practice SBAR, review prioritization, or walk through dosage-calculation setup. It uses the nursing knowledge base first and pulls in current authoritative sources when needed. Educational support only, not patient-specific clinical instruction.`;

export function ChatShell({ initialPrompts }: ChatShellProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [assistantTurns, setAssistantTurns] = useState<Record<string, AssistantTurn>>({});
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const renderedMessages = useMemo(() => {
    return messages.map((message) => {
      if (message.role === "assistant") {
        return {
          ...message,
          references: assistantTurns[message.id]?.references ?? [],
        };
      }

      return {
        ...message,
        references: [] as AssistantReference[],
      };
    });
  }, [assistantTurns, messages]);

  async function submitMessage(rawText: string) {
    const content = rawText.trim();

    if (!content || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setDraft("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const payload = (await response.json()) as
        | { answer?: string; references?: AssistantReference[]; error?: string }
        | undefined;

      if (!response.ok || !payload?.answer) {
        throw new Error(payload?.error ?? "The assistant returned an invalid response.");
      }

      const assistantId = crypto.randomUUID();

      setAssistantTurns((current) => ({
        ...current,
        [assistantId]: {
          id: assistantId,
          text: payload.answer ?? "",
          references: payload.references ?? [],
        },
      }));

      setMessages((current) => [
        ...current,
        {
          id: assistantId,
          role: "assistant",
          content: payload.answer ?? "",
        },
      ]);
    } catch (caughtError) {
      const message =
        caughtError instanceof Error ? caughtError.message : "Something went wrong.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleReset() {
    if (isLoading) {
      return;
    }

    setMessages([]);
    setAssistantTurns({});
    setDraft("");
    setError(null);
  }

  return (
    <section className="chat-card" aria-label={`Chat with ${assistantProfile.assistantName}`}>
      <div className="chat-header">
        <div>
          <h2 className="chat-title">Chat with {assistantProfile.assistantName}</h2>
          <p className="chat-subtitle">{assistantProfile.tagline}</p>
        </div>
        <button className="ghost-button" onClick={handleReset} type="button">
          New chat
        </button>
      </div>

      <div className="chat-scroll">
        <div className="welcome-box">
          <p>{starterMessage}</p>
          {messages.length === 0 ? (
            <div className="prompt-grid">
              {initialPrompts.map((prompt) => (
                <button
                  className="prompt-chip"
                  key={prompt}
                  onClick={() => void submitMessage(prompt)}
                  type="button"
                >
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {renderedMessages.map((message) => (
          <article className={`message ${message.role}`} key={message.id}>
            <span className="message-role">
              {message.role === "assistant" ? assistantProfile.assistantName : "You"}
            </span>
            <div className="message-card">{message.content}</div>
            {message.role === "assistant" && message.references.length > 0 ? (
              <div className="citation-list">
                {message.references.map((reference, index) =>
                  reference.url ? (
                    <a
                      className="citation-pill"
                      href={reference.url}
                      key={`${message.id}-${reference.label}-${index}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <strong>{reference.label}</strong>
                      <span>{reference.kind === "web" ? "Web source" : "Knowledge base"}</span>
                    </a>
                  ) : (
                    <span
                      className="citation-pill"
                      key={`${message.id}-${reference.label}-${index}`}
                    >
                      <strong>{reference.label}</strong>
                      <span>{reference.kind === "web" ? "Web source" : "Knowledge base"}</span>
                    </span>
                  ),
                )}
              </div>
            ) : null}
          </article>
        ))}

        {isLoading ? (
          <article className="message assistant">
            <span className="message-role">{assistantProfile.assistantName}</span>
            <div className="message-card">Thinking through the request...</div>
          </article>
        ) : null}
      </div>

      <div className="composer">
        <form
          className="composer-form"
          onSubmit={(event) => {
            event.preventDefault();
            void submitMessage(draft);
          }}
          ref={formRef}
        >
          <textarea
            className="composer-textarea"
            onChange={(event) => setDraft(event.target.value)}
            placeholder={`Ask ${assistantProfile.assistantName} to explain a nursing concept, review a practice scenario, or help you study.`}
            value={draft}
          />
          <div className="composer-row">
            <span className="composer-hint">
              Best results come from specifics: topic, level, scenario, what confuses you, and the kind of output you want.
            </span>
            <button className="solid-button" disabled={isLoading || !draft.trim()} type="submit">
              {isLoading ? "Working..." : "Send"}
            </button>
          </div>
          {error ? <div className="error-text">{error}</div> : null}
        </form>
      </div>
    </section>
  );
}

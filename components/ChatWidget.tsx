"use client";

import { MessageCircle, X, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ChatMessage = {
  role: "assistant" | "user";
  content: string;
};

type ChatWidgetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ChatWidget({ open, onOpenChange }: ChatWidgetProps) {
  const [hideLauncher, setHideLauncher] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  // Inline chat links replace the floating control near the form and footer.
  useEffect(() => {
    const sections = document.querySelectorAll("#intake, .site-footer");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setHideLauncher(visible.size > 0);
    });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeRef.current?.focus({ preventScroll: true });
    const viewport = window.visualViewport;
    const fitPanel = () => {
      if (!viewport || !panelRef.current) return;
      panelRef.current.style.setProperty(
        "--chat-visible-height",
        `${viewport.height}px`,
      );
      panelRef.current.style.setProperty(
        "--chat-visible-top",
        `${viewport.offsetTop}px`,
      );
    };
    fitPanel();
    viewport?.addEventListener("resize", fitPanel);
    viewport?.addEventListener("scroll", fitPanel);
    return () => {
      viewport?.removeEventListener("resize", fitPanel);
      viewport?.removeEventListener("scroll", fitPanel);
      requestAnimationFrame(() => {
        const target = trigger?.isConnected
          ? trigger
          : document.querySelector<HTMLButtonElement>(".chat-launcher");
        target?.focus({ preventScroll: true });
      });
    };
  }, [open]);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Welcome to Faith Hill Holdings. Are you looking for housing, commercial space, partnership information, or do you have a general question?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const transcript = transcriptRef.current;
    if (transcript) transcript.scrollTop = transcript.scrollHeight;
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open || sessionId) return;

    const startSession = async () => {
      try {
        const res = await fetch("/api/chat/start", {
          method: "POST",
        });
        const data = await res.json();
        if (data.sessionId) {
          setSessionId(data.sessionId);
        }
      } catch (error) {
        console.error("Chat start failed", error);
      }
    };

    startSession();
  }, [open, sessionId]);

  const sendMessage = async () => {
    if (loading || !input.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          message: input,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "Thanks for your message. A receptionist can also help right away if you call the main line.",
        },
      ]);
    } catch (error) {
      console.error("Chat message failed", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, something went wrong. Please try again or call the main line for immediate help.",
        },
      ]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  return (
    <>
      {!open && !hideLauncher && (
        <button
          onClick={() => onOpenChange(true)}
          type="button"
          aria-label="Ask a question"
          aria-haspopup="dialog"
          aria-controls="support-chat"
          title="Ask a question"
          className="chat-launcher"
        >
          <MessageCircle className="h-5 w-5" />
        </button>
      )}

      {open && (
        <div
          ref={panelRef}
          id="support-chat"
          role="dialog"
          aria-label="Faith Hill support chat"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              onOpenChange(false);
            }
          }}
          className="chat-panel"
        >
          <div className="chat-header flex items-center justify-between px-5 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Faith Hill Holdings</p>
              <p className="text-xs text-stone-300">Support Assistant</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="chat-close"
              aria-label="Close chat"
              onClick={() => onOpenChange(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            ref={transcriptRef}
            role="log"
            aria-label="Chat messages"
            aria-live="polite"
            className="chat-transcript flex-1 space-y-3 overflow-y-auto bg-stone-50 p-4"
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                  msg.role === "assistant"
                    ? "bg-white text-stone-800 shadow-sm"
                    : "ml-auto bg-stone-900 text-white"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="max-w-[85%] rounded-2xl bg-white px-4 py-3 text-sm text-stone-500 shadow-sm">
                Typing...
              </div>
            )}
          </div>

          <div className="chat-composer border-t border-stone-200 bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                aria-label="Your question"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Type your question..."
                className="flex-1 rounded-2xl border border-stone-300 px-4 py-3 text-sm outline-none"
              />
              <button
                aria-label="Send message"
                disabled={loading || !input.trim()}
                onClick={sendMessage}
                className="rounded-2xl bg-stone-900 px-4 py-3 text-white"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

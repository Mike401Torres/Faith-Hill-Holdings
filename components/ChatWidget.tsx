"use client";

import { MessageCircle, X, Send } from "lucide-react";
import { useEffect, useState } from "react";

type ChatMessage = {
  role: "assistant" | "user";
  content: string;
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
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
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="chat-launcher fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-stone-900 px-5 py-4 text-sm font-semibold text-white shadow-2xl"
        >
          <MessageCircle className="h-5 w-5" />
          Ask a Question
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Faith Hill support chat"
          className="chat-panel fixed bottom-6 right-6 z-50 flex h-[540px] w-[360px] flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl"
        >
          <div className="chat-header flex items-center justify-between bg-stone-900 px-5 py-4 text-white">
            <div>
              <p className="text-sm font-semibold">Faith Hill Holdings</p>
              <p className="text-xs text-stone-300">Support Assistant</p>
            </div>
            <button aria-label="Close chat" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-stone-50 p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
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

          <div className="border-t border-stone-200 bg-white p-3">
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


"use client";

import { useState } from "react";
import type { Message } from "@/lib/types";

export default function AIChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setLoading(true);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();
      const aiMsg = { role: "model", content: data.reply };
      setMessages((m) => [...m, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m,
        { role: "model", content: "⚠️ Sorry, I had trouble answering. Try again later." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="border rounded p-3 h-96 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
            <span className="block my-2">
              <strong>{m.role === "user" ? "You" : "SALOOK360 AI"}:</strong> {m.content}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-3">
        <input
          className="flex-1 border rounded px-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask SALOOK360..."
        />
        <button onClick={sendMessage} disabled={loading} className="bg-green-600 text-white px-3 py-1 rounded">
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}


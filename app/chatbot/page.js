
"use client";

import { useState } from "react";
import ProtectedRoute from "../../src/app/components/ProtectedRoute";
import { useAuth } from "../../src/app/context/AuthContext";
import { saveChat } from "../../src/app/lib/chatService";

export default function ChatbotPage() {
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(e) {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const newMessages = [
      ...messages,
      { role: "user", content: input.trim() },
    ];

    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      const reply =
        typeof data.reply === "string"
          ? data.reply
          : data.reply.map((part) => part.text || "").join("");

      const updatedMessages = [
        ...newMessages,
        { role: "assistant", content: reply },
      ];

      setMessages(updatedMessages);

      // Save conversation in Firebase
      if (user) {
        await saveChat(user.uid, updatedMessages);
      }
    } catch (err) {
      console.error("Chatbot error:", err);
      setError(
        err.message || "Unable to connect to CyberNova AI."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-950 text-white p-6">
        <div className="max-w-3xl mx-auto">

          <h1 className="text-3xl font-bold text-cyan-400 text-center mb-2">
            CyberNova AI
          </h1>

          <p className="text-center text-slate-400 mb-8">
            Your AI assistant for online safety
          </p>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 min-h-[400px] max-h-[500px] overflow-y-auto mb-5">

            {messages.length === 0 && (
              <div className="text-center text-slate-400 mt-24">
                <p className="text-xl mb-3">Hello! 👋</p>
                <p>
                  Ask me about phishing, fake links, OTP scams,
                  banking fraud, or online safety.
                </p>
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-4 flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`rounded-xl p-4 max-w-[85%] whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-cyan-600 text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  <p className="text-xs font-bold mb-2">
                    {msg.role === "user" ? "You" : "CyberNova AI"}
                  </p>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <p className="text-cyan-400">
                CyberNova AI is thinking...
              </p>
            )}
          </div>

          {error && (
            <p className="text-red-400 mb-4">{error}</p>
          )}

          <form onSubmit={sendMessage} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask CyberNova AI something..."
              className="flex-1 rounded-lg bg-slate-800 border border-slate-600 px-4 py-3 outline-none focus:border-cyan-400"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-cyan-500 text-slate-950 font-bold px-6 rounded-lg hover:bg-cyan-400 disabled:opacity-50"
            >
              Send
            </button>
          </form>

        </div>
      </main>
    </ProtectedRoute>
  );
}

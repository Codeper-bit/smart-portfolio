import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");

export default function Xion() {
  const [askxion, setAskxion] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const promptSuggestions = [
    "What are Codeper-bit's key technical skills?",
    "Tell me about the AI & Fullstack projects built.",
    "Is Codeper-bit available for hire or contract work?",
    "How many years of experience does Codeper-bit have?",
  ];

  // Core function: sends the user query to the FastAPI backend and streams the reply
  const handleSendMessage = async (textToSend) => {
    const query = textToSend || askxion;
    if (!query.trim() || isLoading) return;

    // 1. Add user message to UI
    const userMsg = { id: Date.now(), sender: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    setAskxion("");
    setIsLoading(true);

    const aiId = Date.now() + 1;

    try {
      const response = await fetch(`${API_URL}/ask_xion_stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_message: query }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      // Add the empty AI bubble, then fill it as chunks arrive
      setMessages((prev) => [...prev, { id: aiId, sender: "ai", text: "" }]);
      setIsLoading(false);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) => (m.id === aiId ? { ...m, text: m.text + chunk } : m))
        );
      }
    } catch (error) {
      console.error("Error communicating with backend:", error);
      const errText = "Sorry, I couldn't reach the server. Please try again.";
      setMessages((prev) =>
        prev.some((m) => m.id === aiId)
          ? prev.map((m) => (m.id === aiId ? { ...m, text: m.text || errText } : m))
          : [...prev, { id: aiId, sender: "ai", text: errText }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage();
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] bg-slate-950 text-slate-100 font-sans">
      {/* HEADER */}
      <header className="border-b border-slate-800/80 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between bg-slate-950/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <h1 className="font-bold text-white text-sm sm:text-base leading-none truncate">
              Xion AI
            </h1>
            <span className="text-xs text-slate-400 hidden xs:inline">
              Portfolio &amp; Career Assistant
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/"
            className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition hidden sm:inline-flex"
          >
            ← Home
          </Link>
          <button
            type="button"
            onClick={() => setMessages([])}
            className="text-xs px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition"
          >
            Clear Chat
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col justify-center items-center px-3 sm:px-4 py-6 sm:py-8 max-w-4xl w-full mx-auto">
        {/* EMPTY STATE */}
        {messages.length === 0 ? (
          <div className="w-full max-w-2xl text-center space-y-6 sm:space-y-8 my-auto py-8 sm:py-12">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                What would you like to know?
              </h2>
              <p className="text-slate-400 text-sm max-w-md mx-auto px-2">
                Ask anything about Codeper-bit&apos;s technical background,
                projects, or employment history.
              </p>
            </div>

            {/* SUGGESTION TILES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {promptSuggestions.map((prompt, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSendMessage(prompt)}
                  className="p-3.5 sm:p-4 bg-slate-900/80 hover:bg-slate-900 border border-slate-800/80 hover:border-indigo-500/40 rounded-xl text-xs text-slate-300 hover:text-white transition group flex flex-col justify-between gap-2 shadow-sm text-left"
                >
                  <span>{prompt}</span>
                  <span className="text-indigo-400 opacity-0 group-hover:opacity-100 transition text-[10px] font-semibold">
                    Ask question →
                  </span>
                </button>
              ))}
            </div>

            {/* CENTERED INPUT FORM */}
            <form onSubmit={handleSubmit} className="w-full relative pt-2 sm:pt-4">
              <div className="relative flex items-center bg-slate-900 border border-slate-800 focus-within:border-indigo-500/80 rounded-2xl p-1.5 sm:p-2 shadow-2xl transition">
                <input
                  type="text"
                  value={askxion}
                  onChange={(e) => setAskxion(e.target.value)}
                  placeholder="Message Xion AI..."
                  className="w-full bg-transparent px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!askxion.trim() || isLoading}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-medium rounded-xl text-xs transition shadow-md shrink-0"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* ACTIVE CHAT FEED */
          <div className="w-full flex-1 flex flex-col justify-between max-w-3xl">
            <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 sm:gap-4 ${msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                >
                  {msg.sender === "ai" && (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-400 shrink-0 mt-0.5">
                      X
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] sm:max-w-[80%] p-3 sm:p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === "user"
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-sm markdown"
                      }`}
                  >
                    {msg.sender === "ai" ? (
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.text}
                      </ReactMarkdown>
                    ) : (
                      msg.text
                    )}
                  </div>

                  {msg.sender === "user" && (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 shrink-0 mt-0.5">
                      U
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 sm:gap-4 justify-start items-center">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-400 shrink-0">
                    X
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3 sm:p-4 rounded-2xl rounded-bl-sm text-xs text-slate-400 flex items-center gap-2">
                    <span className="animate-pulse">Xion is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* INPUT FORM FOR CONTINUOUS CHAT */}
            <form
              onSubmit={handleSubmit}
              className="w-full sticky bottom-4 sm:bottom-6 pt-2"
            >
              <div className="relative flex items-center bg-slate-900/90 backdrop-blur-md border border-slate-800 focus-within:border-indigo-500/80 rounded-2xl p-1.5 sm:p-2 shadow-2xl transition">
                <input
                  type="text"
                  value={askxion}
                  onChange={(e) => setAskxion(e.target.value)}
                  placeholder="Ask a follow-up question..."
                  className="w-full bg-transparent px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!askxion.trim() || isLoading}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-medium rounded-xl text-xs transition shadow-md shrink-0"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
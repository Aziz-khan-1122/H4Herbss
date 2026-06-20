import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, RefreshCw, Heart, AlertCircle, ShieldAlert, BadgeInfo, Star } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIGuide() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  const initialChips = [
    "What are the 92 minerals inside Irish Sea Moss?",
    "How does Shilajit increase my daily mitochondrial energy?",
    "What are the core fundamentals of an alkaline cellular plan?",
    "Can you suggest a remedy regime for bronchial breathing & mucus clear?",
  ];

  useEffect(() => {
    // Initial welcome message from AI
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome-token",
          role: "model",
          text: "Greetings, friend. I am your H4Herbs Cellular Wellness Advisor, calibrated on wildcrafted botanicals, Sebi-inspired cellular nutrition, and organic minerals. How may I guide your biological systems on your wellness journey today?",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorText(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: textToSend,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        throw new Error("Wellness system link interrupted. Please try again.");
      }

      const data = await response.json();
      
      const replyMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "model",
        text: data.reply || "I am processing the properties of that herb...",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, replyMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Wellness link interrupted.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetHistory = () => {
    setMessages([
      {
        id: "welcome-token-reset",
        role: "model",
        text: "System refreshed. How may I assist in balancing your alkaline pH or designing your supplement schedule today?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setErrorText(null);
  };

  return (
    <div id="ai-advisor-panel" className="max-w-4xl mx-auto px-4 py-6 animate-fade-in">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[70vh]">
        {/* Header Banner */}
        <div className="p-4 bg-zinc-950 border-b border-zinc-850 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-sans font-extrabold text-stone-100 flex items-center gap-1.5 leading-none">
                AI Sourcing Advisor
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping shadow shadow-emerald-500" />
              </h3>
              <p className="text-[10px] font-mono text-zinc-500 mt-1 uppercase tracking-widest">
                Bio-Organic Intelligence
              </p>
            </div>
          </div>

          <button
            id="ai-console-clear"
            onClick={handleResetHistory}
            className="p-2 hover:bg-zinc-805/50 hover:text-white rounded-lg text-zinc-400 font-mono text-[10px] border border-zinc-800 tracking-wide flex items-center gap-1.5 uppercase font-bold transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Clear Logs
          </button>
        </div>

        {/* Message Log Console View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-zinc-950/40 relative">
          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          
          {messages.map((msg) => {
            const isAI = msg.role === "model";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${isAI ? "self-start mr-auto" : "self-end ml-auto flex-row-reverse"}`}
              >
                {/* Avatar Icon */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0 select-none ${
                  isAI 
                    ? "bg-gradient-to-tr from-emerald-600 to-emerald-400 text-zinc-950 font-black" 
                    : "bg-zinc-800 text-stone-300 border border-zinc-700"
                }`}>
                  {isAI ? "H4" : "ME"}
                </div>

                <div className="space-y-1.5">
                  <div className={`p-4 rounded-2xl text-xs md:text-sm font-sans leading-relaxed whitespace-pre-line shadow ${
                    isAI 
                      ? "bg-zinc-900 border border-zinc-800 text-zinc-200" 
                      : "bg-emerald-500 text-zinc-950 font-medium"
                  }`}>
                    {msg.text}
                  </div>
                  <span className="block text-[8px] font-mono text-zinc-600 tracking-wider">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Loading status bar */}
          {isLoading && (
            <div className="flex gap-3 max-w-[80%] self-start mr-auto items-center animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
              </div>
              <div className="px-4 py-3 bg-zinc-900 border border-zinc-850 rounded-2xl text-xs font-mono text-zinc-500">
                AI Advisor retrieving molecular properties of organic acids...
              </div>
            </div>
          )}

          {/* Error Indicator state */}
          {errorText && (
            <div className="flex gap-2 items-center text-xs text-rose-400 px-4 py-3 bg-rose-950/20 border border-rose-900/30 rounded-xl max-w-md mx-auto">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{errorText}</span>
            </div>
          )}

          <div ref={consoleEndRef} />
        </div>

        {/* Suggestion Sourcing Chips Chips */}
        {messages.length === 1 && (
          <div className="px-4 py-3 bg-zinc-950 border-t border-zinc-850/80">
            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600 mb-2">
              Suggested Wellness Enquiries:
            </p>
            <div className="flex flex-wrap gap-2">
              {initialChips.map((chip, i) => (
                <button
                  key={i}
                  id={`chip-suggest-btn-${i}`}
                  onClick={() => handleSendMessage(chip)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800/80 hover:border-emerald-500/40 text-[11px] text-zinc-400 hover:text-stone-100 transition-all text-left cursor-pointer font-sans"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input area console actions */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-850 flex gap-2">
          <input
            id="ai-console-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(inputText);
            }}
            placeholder="Enquire about compound benefits, Sebi protocols, or schedules..."
            className="flex-1 bg-zinc-900 border border-zinc-800 focus:outline-none focus:border-emerald-505/50 rounded-xl px-4 py-3 text-xs md:text-sm font-sans text-stone-200"
          />
          <button
            id="ai-console-send"
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim() || isLoading}
            className="px-4.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 transition-all flex items-center justify-center shadow disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4 text-zinc-950 fill-zinc-950" />
          </button>
        </div>

        {/* Advisor disclaimer shield */}
        <div className="p-2.5 bg-zinc-950 border-t border-zinc-850/60 text-center text-[10px] font-mono text-zinc-500 tracking-wide uppercase">
          *Discourse is for botanical educational purposes only. Direct medical concerns to a professional.
        </div>
      </div>
    </div>
  );
}

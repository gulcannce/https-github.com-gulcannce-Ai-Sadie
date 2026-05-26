import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Message, AppAction } from "../types";
import { 
  Send, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  AlertTriangle, 
  User, 
  CheckCircle, 
  Clock, 
  Dribbble,
  Calendar,
  CheckSquare,
  Search
} from "lucide-react";

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (text: string) => Promise<void>;
  onExecuteActions: (actions: AppAction[]) => void;
  isLoading: boolean;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  currentUserEmail?: string;
}

export default function ChatPanel({
  messages,
  onSendMessage,
  onExecuteActions,
  isLoading,
  voiceEnabled,
  onToggleVoice,
  currentUserEmail
}: ChatPanelProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    
    const textToSend = inputText.trim();
    setInputText("");
    await onSendMessage(textToSend);
  };

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div id="chat-panel" className="flex flex-col h-full bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden relative">
      {/* Panel Hero Header */}
      <div className="bg-slate-900/60 p-4 border-b border-slate-900 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            {/* Online glow */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-950" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h3 className="font-display font-medium text-sm text-white">SADIE</h3>
              <span className="text-[10px] bg-indigo-900/40 border border-indigo-500/20 px-1.5 py-0.2 rounded-full text-indigo-300 font-mono">
                Model: 3.5-Flash
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Kişiselleştirilmiş Yapay Zeka Dostunuz</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* TTS Activation Toggle */}
          <button
            onClick={onToggleVoice}
            title={voiceEnabled ? "Sadie'nin Sesini Sustur" : "Sadie'nin Sesini Aç (Sesli Yanıt)"}
            className={`p-2 rounded-lg border transition-all ${
              voiceEnabled 
                ? "bg-indigo-600/10 border-indigo-500/40 text-indigo-400" 
                : "bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300"
            }`}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Message Feed Canvas */}
      <div className="flex-grow p-4 overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-850">
              💬
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-medium text-sm text-white">Sadie ile sohbete başlayın</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Yapılacak işlerinizi yönetebilir, takviminizi ayarlayabilir veya sizin için gerçek zamanlı internet aramaları yapabilir.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 pt-2 w-full text-left text-[11px] text-indigo-300">
              <button 
                onClick={() => setInputText("Yarın saat 14:00'e bir strateji oturumu planla")}
                className="bg-slate-900/60 border border-slate-850 hover:border-indigo-550 p-2 rounded-lg font-mono text-left transition-colors"
              >
                &gt; "Yarın saat 14:00'e bir strateji oturumu planla"
              </button>
              <button 
                onClick={() => setInputText("Görevlerime 'Market alışverişi yap' ekle")}
                className="bg-slate-900/60 border border-slate-850 hover:border-indigo-550 p-2 rounded-lg font-mono text-left transition-colors"
              >
                &gt; "Görevlerime 'Market alışverişi yap' ekle"
              </button>
              <button 
                onClick={() => setInputText("Teknoloji dünyasındaki en son haberleri ara")}
                className="bg-slate-900/60 border border-slate-850 hover:border-indigo-550 p-2 rounded-lg font-mono text-left transition-colors"
              >
                &gt; "Teknoloji dünyasındaki en son haberleri ara"
              </button>
            </div>
          </div>
        ) : (
          messages.map((m) => {
            const isUser = m.role === "user";
            return (
              <div
                key={m.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2 max-w-full`}
              >
                {/* Avatar */}
                {!isUser && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-xs text-indigo-400 shrink-0">
                    S
                  </div>
                )}
                
                <div className={`space-y-1.5 max-w-[85%]`}>
                  {/* Sender Name / Time */}
                  <div className={`flex items-center space-x-1.5 text-[10px] text-slate-500 ${isUser ? "justify-end" : "justify-start"}`}>
                    <span className="font-medium text-slate-400">{isUser ? "Siz" : "Sadie"}</span>
                    <span>•</span>
                    <span>{m.timestamp}</span>
                  </div>

                  {/* Bubble content */}
                  <div className={`p-3.5 rounded-2xl ${
                    isUser 
                      ? "bg-indigo-600 text-white rounded-tr-sm" 
                      : "bg-slate-900/40 text-slate-200 border border-slate-850 rounded-tl-sm"
                  }`}>
                    <p className="text-xs sm:text-sm whitespace-pre-line leading-relaxed">{m.content}</p>

                    {/* Triggered Actions Notification inside Sadie bubble */}
                    {!isUser && m.actions && m.actions.length > 0 && (
                      <div className="mt-3.5 pt-3 border-t border-slate-800/60 text-[11px] text-slate-400 space-y-1.5 font-mono">
                        <span className="text-teal-400 font-semibold block text-[10px] uppercase tracking-wider">
                          🛠️ Çalışma Alanı Araçları Tetiklendi:
                        </span>
                        {m.actions.map((act, actIdx) => (
                          <div key={actIdx} className="bg-slate-950/80 border border-indigo-950/40 p-1.5 rounded-lg flex items-center space-x-1.5">
                            {act.type === "add_task" && (
                              <>
                                <CheckSquare className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                                <span className="text-[10px] truncate text-slate-300">
                                  Görev Eklendi: "{act.taskTitle}"
                                </span>
                              </>
                            )}
                            {act.type === "add_event" && (
                              <>
                                <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                <span className="text-[10px] truncate text-slate-300">
                                  Takvime Eklendi: "{act.eventTitle}"
                                </span>
                              </>
                            )}
                            {act.type === "search_news" && (
                              <>
                                <Search className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                <span className="text-[10px] truncate text-slate-300">
                                  Arama Sorgusu: "{act.newsTopic}"
                                </span>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {isUser && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-xs text-slate-400 shrink-0">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex justify-start items-start gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-xs text-indigo-400 shrink-0 animate-pulse">
              S
            </div>
            <div className="space-y-1 max-w-[85%]">
              <span className="text-[10px] text-slate-500">Sadie düşünüyor...</span>
              <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-2xl rounded-tl-sm flex items-center space-x-1 h-10 shrink-0">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Tray */}
      <div className="bg-slate-900/30 p-3 border-t border-slate-900">
        <form onSubmit={handleSend} className="flex space-x-2">
          <input
            type="text"
            className="flex-grow bg-slate-900/80 hover:bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-hidden focus:border-indigo-550 transition-colors placeholder-slate-500"
            placeholder="Sadie'ye bir mesaj veya iş akışı yazın..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className={`px-4.5 rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-lg ${
              inputText.trim() && !isLoading
                ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/10"
                : "bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

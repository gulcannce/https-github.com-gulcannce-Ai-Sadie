import React, { useState } from "react";
import { NewsArticle } from "../types";
import { 
  Newspaper, 
  Search, 
  Sparkles, 
  ExternalLink, 
  BookOpen, 
  AlertTriangle,
  Lightbulb,
  Globe
} from "lucide-react";

interface NewsPanelProps {
  currentNews: NewsArticle | null;
  onSearchNews: (topic: string) => Promise<void>;
  isLoading: boolean;
}

export default function NewsPanel({
  currentNews,
  onSearchNews,
  isLoading
}: NewsPanelProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    onSearchNews(query.trim());
  };

  return (
    <div id="news-panel" className="bg-slate-950 border border-slate-900 rounded-2xl p-6 flex flex-col h-full overflow-hidden">
      {/* Title Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-900 mb-5">
        <div>
          <h3 className="font-display font-medium text-base text-white">Canlı Bilgi ve Haber Araştırma</h3>
          <p className="text-[11px] text-slate-400">Google Arama desteğiyle güçlendirilmiş gerçek zamanlı kaynaklar</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-850 px-2 flex items-center space-x-1.5 py-1 rounded-lg text-xs text-teal-400 font-mono">
          <Globe className="w-3.5 h-3.5" />
          <span>Gerçek Zamanlı</span>
        </div>
      </div>

      {/* Query Search Trigger Form */}
      <form onSubmit={handleSubmit} className="flex space-x-2 mb-6">
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Konu başlığı arayın (Ör. 'Yapay Zeka 2026', 'Yazılım Trendleri')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
            className="w-full bg-slate-900/40 hover:bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-xs sm:text-sm pl-10 focus:outline-hidden focus:border-indigo-550 transition-colors placeholder-slate-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
        </div>
        <button
          type="submit"
          disabled={!query.trim() || isLoading}
          className={`px-5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 transition-all ${
            query.trim() && !isLoading
              ? "bg-indigo-600 hover:bg-indigo-500 text-white"
              : "bg-slate-900 text-slate-500 border border-slate-850 cursor-not-allowed"
          }`}
        >
          Araştır
        </button>
      </form>

      {/* News Viewer Area */}
      <div className="flex-grow overflow-y-auto pr-1">
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 animate-spin" />
              <Search className="w-4 h-4 text-indigo-400 absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="space-y-1 max-w-xs">
              <span className="text-xs font-semibold text-white">Canlı arama sorgulanıyor...</span>
              <p className="text-[10px] text-slate-500 leading-relaxed font-mono">
                Sunucu üzerinde gerçek zamanlı arama motoru tetikleniyor ve semantik atıflar hesaplanıyor.
              </p>
            </div>
          </div>
        ) : currentNews ? (
          <div className="space-y-6">
            
            {/* Intel Summary */}
            <div className="bg-slate-900/30 border border-slate-850 p-5 rounded-xl space-y-4">
              <div className="flex items-center space-x-2 pb-2.5 border-b border-slate-900">
                <Lightbulb className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-semibold text-slate-200">
                  Sadie Bulguları: "{currentNews.topic}"
                </span>
                <span className="text-[9px] text-slate-500 font-mono ml-auto">
                  Senkronizasyon: {currentNews.loadedAt}
                </span>
              </div>

              {/* Summary Text Render (Raw text fallback with clean spacing) */}
              <div className="text-xs leading-relaxed text-slate-300 whitespace-pre-line font-sans space-y-2">
                {currentNews.summary}
              </div>
            </div>

            {/* Citation Sources Grid */}
            {currentNews.sources && currentNews.sources.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-semibold text-slate-400 block tracking-wider uppercase">
                  Doğrulanmış Kaynak ve Alıntılar ({currentNews.sources.length}):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
                  {currentNews.sources.map((src, srcIdx) => (
                    <a
                      key={srcIdx}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-slate-900/40 border border-slate-850 hover:border-indigo-500/30 rounded-xl flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div className="space-y-0.5 min-w-0 pr-2">
                        <span className="text-[11px] font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors block truncate">
                          {src.title}
                        </span>
                        <span className="text-[9px] text-slate-500 font-mono block truncate">
                          {src.uri}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white shrink-0 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 space-y-2 outline-dotted outline-1 outline-slate-850 rounded-xl bg-slate-900/5">
            <Newspaper className="w-6 h-6 text-slate-600 mb-1" />
            <h4 className="font-display font-medium text-sm text-slate-400">Canlı Haber Akışı Yüklenmedi</h4>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              Yukarıya bilgi edinmek istediğiniz bir konu yazın veya Sadie'ye doğrudan sohbet alanından yeni bir arama başlatmasını söyleyin.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

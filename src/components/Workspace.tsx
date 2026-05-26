import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Message, Task, CalendarEvent, NewsArticle, AppAction } from "../types";
import ChatPanel from "./ChatPanel";
import TaskManager from "./TaskManager";
import Scheduler from "./Scheduler";
import NewsPanel from "./NewsPanel";
import { 
  Sparkles, 
  MessageSquare, 
  CheckSquare, 
  Calendar, 
  Newspaper, 
  ArrowLeft, 
  Home,
  Bell,
  Heart,
  HelpCircle
} from "lucide-react";

interface WorkspaceProps {
  initialPrompt?: string;
  onExitWorkspace: () => void;
}

export default function Workspace({ initialPrompt, onExitWorkspace }: WorkspaceProps) {
  const [activeTab, setActiveTab] = useState<"chat" | "tasks" | "scheduler" | "news">("chat");
  const [messages, setMessages] = useState<Message[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [currentNews, setCurrentNews] = useState<NewsArticle | null>(null);
  
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [isNewsLoading, setIsNewsLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Load state from local storage securely
  useEffect(() => {
    // 1. Load tasks
    const cachedTasks = localStorage.getItem("sadie_tasks");
    if (cachedTasks) {
      setTasks(JSON.parse(cachedTasks));
    } else {
      const defaultTasks: Task[] = [
        { id: "t1", title: "Sadie ile pazarlama hedeflerini gözden geçir", completed: false, priority: "high", createdAt: "2026-05-26" },
        { id: "t2", title: "Bülten taslaklarını tamamla", completed: true, priority: "medium", createdAt: "2026-05-26" },
        { id: "t3", title: "Takip toplantıları planla", completed: false, priority: "low", createdAt: "2026-05-26" }
      ];
      setTasks(defaultTasks);
      localStorage.setItem("sadie_tasks", JSON.stringify(defaultTasks));
    }

    // 2. Load events
    const cachedEvents = localStorage.getItem("sadie_events");
    if (cachedEvents) {
      setEvents(JSON.parse(cachedEvents));
    } else {
      const defaultEvents: CalendarEvent[] = [
        { id: "e1", title: "Sadie Tanıtımı ve Strateji Demosu", time: "2026-05-26T11:00:00", type: "meeting" },
        { id: "e2", title: "Ürün Senkronizasyon Revizyon Oturumu", time: "2026-05-27T15:30:00", type: "meeting" }
      ];
      setEvents(defaultEvents);
      localStorage.setItem("sadie_events", JSON.stringify(defaultEvents));
    }

    // 3. Setup Messages Feed
    const introMsg: Message = {
      id: "intro-1",
      role: "assistant",
      content: "Merhaba! Ben Sadie, kişisel yapay zeka asistanınız. Birleşik aktif çalışma alanınıza hoş geldiniz! Bugün takviminizi veya iş listenizi kolaylaştırmak için ne yapabiliriz?",
      timestamp: formatTime(new Date())
    };

    const cachedMessages = localStorage.getItem("sadie_messages");
    if (cachedMessages) {
      const parsedMsgs = JSON.parse(cachedMessages);
      setMessages(parsedMsgs.length > 0 ? parsedMsgs : [introMsg]);
    } else {
      setMessages([introMsg]);
    }
  }, []);

  // Set up Initial Prompt from Landing page if present
  useEffect(() => {
    if (initialPrompt && messages.length > 0) {
      // Prevent running multiple times
      const alreadySent = messages.some(m => m.content === initialPrompt && m.role === "user");
      if (!alreadySent) {
        handleSendMessage(initialPrompt);
      }
    }
  }, [initialPrompt, messages]);

  // Save states helper functions
  const saveTasks = (updated: Task[]) => {
    setTasks(updated);
    localStorage.setItem("sadie_tasks", JSON.stringify(updated));
  };

  const saveEvents = (updated: CalendarEvent[]) => {
    setEvents(updated);
    localStorage.setItem("sadie_events", JSON.stringify(updated));
  };

  const saveMessages = (updated: Message[]) => {
    setMessages(updated);
    localStorage.setItem("sadie_messages", JSON.stringify(updated));
  };

  // Text-To-Speech Clean Runner
  const handleSpeakText = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;

    // Clean markdown characters from Sadie's message for audio
    const speechStr = text
      .replace(/[\*\#\_\>`]/g, "")
      .replace(/- /g, "")
      .trim();

    // Cancel active synthesis first
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(speechStr);
    
    // Choose high-quality voice if possible
    const voices = window.speechSynthesis.getVoices();
    const defaultVoice = voices.find(v => v.lang.startsWith("en") || v.lang.startsWith("tr"));
    if (defaultVoice) {
      utterance.voice = defaultVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  };

  // Display top notifications
  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Core Agentic Actions Dispatcher
  const executeActions = (actions: AppAction[]) => {
    if (!actions || actions.length === 0) return;

    actions.forEach((act) => {
      if (act.type === "add_task" && act.taskTitle) {
        // Add task automatically
        const newTask: Task = {
          id: Math.random().toString(36).substring(3),
          title: act.taskTitle,
          completed: false,
          priority: "medium",
          createdAt: new Date().toISOString().split("T")[0]
        };
        const updated = [...tasks, newTask];
        saveTasks(updated);
        showToast(`📋 Görev dinamik olarak eklendi: "${act.taskTitle}"`);
      }

      if (act.type === "add_event" && act.eventTitle) {
        // Add event
        const newEvent: CalendarEvent = {
          id: Math.random().toString(36).substring(3),
          title: act.eventTitle,
          time: act.eventTime || new Date().toISOString()
        };
        const updated = [...events, newEvent];
        saveEvents(updated);
        showToast(`📅 Etkinlik Mayıs takvimine eklendi: "${act.eventTitle}"`);
      }

      if (act.type === "search_news" && act.newsTopic) {
        // Run breaking news search automatically
        showToast(`🔍 Haberler arama motorunda sorgulanıyor: "${act.newsTopic}"`);
        handleSearchNews(act.newsTopic).then(() => {
          setActiveTab("news");
        });
      }
    });
  };

  // Handle Client Sending Message
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isChatLoading) return;

    const userMsg: Message = {
      id: Math.random().toString(36).substring(3),
      role: "user",
      content: text,
      timestamp: formatTime(new Date())
    };

    const newMessages = [...messages, userMsg];
    saveMessages(newMessages);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });

      if (!response.ok) {
        throw new Error(`Chat API error (Status ${response.status})`);
      }

      const rawData = await response.json();
      
      const sadieReply = rawData.reply || "I didn't quite get that.";
      const sadieActions = rawData.actions || [];

      const assistantMsg: Message = {
        id: Math.random().toString(36).substring(3),
        role: "assistant",
        content: sadieReply,
        timestamp: formatTime(new Date()),
        actions: sadieActions
      };

      const updatedHistory = [...newMessages, assistantMsg];
      saveMessages(updatedHistory);

      // Trigger standard audio synthesis
      handleSpeakText(sadieReply);

      // Execute queued system actions
      executeActions(sadieActions);

    } catch (err: any) {
      console.error("Failed to connect to fullstack chat parser:", err);
      
      const errorMsg: Message = {
        id: Math.random().toString(36).substring(3),
        role: "assistant",
        content: `Sadie arka uç servislerine bağlanılamadı. Lütfen sunucunun 3000 portunda çalıştığından emin olun.\n\nDetaylar: ${err.message}`,
        timestamp: formatTime(new Date())
      };
      saveMessages([...newMessages, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Search Live grounded breaking news
  const handleSearchNews = async (topic: string) => {
    setIsNewsLoading(true);
    try {
      const response = await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic })
      });

      if (!response.ok) {
        throw new Error(`News API response error (Status ${response.status})`);
      }

      const data = await response.json();
      const loadedArticle: NewsArticle = {
        topic,
        summary: data.summary,
        sources: data.sources || [],
        loadedAt: formatTime(new Date())
      };

      setCurrentNews(loadedArticle);
    } catch (err: any) {
      console.error(err);
      showToast(`⚠️ Kaynaklara erişilemedi: ${err.message}`);
    } finally {
      setIsNewsLoading(false);
    }
  };

  // Task events manual adjustments
  const handleAddTask = (title: string, priority: "low" | "medium" | "high") => {
    const newTask: Task = {
      id: Math.random().toString(36).substring(3),
      title,
      completed: false,
      priority,
      createdAt: new Date().toISOString().split("T")[0]
    };
    saveTasks([...tasks, newTask]);
    showToast(`Görev oluşturuldu: "${title}"`);
  };

  const handleToggleTask = (id: string) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    saveTasks(updated);
  };

  const handleDeleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    saveTasks(updated);
  };

  // Calendar manual adjustments
  const handleAddEvent = (title: string, dateStr: string) => {
    const newEvent: CalendarEvent = {
      id: Math.random().toString(36).substring(3),
      title,
      time: dateStr
    };
    saveEvents([...events, newEvent]);
    showToast(`Takvim kaydı kaydedildi: "${title}"`);
  };

  const handleDeleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    saveEvents(updated);
  };

  // Clear Chats Utility
  const clearChatHistory = () => {
    const introMsg: Message = {
      id: "intro-1",
      role: "assistant",
      content: "Sohbet geçmişi temizlendi. Merhaba! Ben Sadie. Bugün iş yükünüzü hafifletmek için ne yapabiliriz?",
      timestamp: formatTime(new Date())
    };
    saveMessages([introMsg]);
    showToast("🧹 Sohbet geçmişi sıfırlandı.");
  };

  return (
    <div id="workspace-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans relative">
      
      {/* Dynamic Action Notification Toast */}
      {notification && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-indigo-950 border border-indigo-500/50 px-5 py-3 rounded-2xl shadow-xl shadow-indigo-500/10 z-50 flex items-center space-x-2.5 animate-bounce max-w-sm">
          <Bell className="w-4 h-4 text-indigo-400 shrink-0" />
          <span className="text-xs text-slate-100 leading-normal">{notification}</span>
        </div>
      )}

      {/* SIDEBAR NAVIGATION CONTROL RAIL */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-900 bg-slate-950 flex flex-col justify-between p-4 shrink-0">
        <div className="space-y-6">
          {/* Logo Brand Brand */}
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-900">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-display font-medium text-white tracking-wider text-sm select-none">SADIE WORKSPACE</span>
            </div>
            
            <button 
              onClick={onExitWorkspace}
              title="Return to Landing Page"
              className="p-1 rounded-md text-slate-500 hover:text-indigo-400 hover:bg-slate-900 transition-colors cursor-pointer shrink-0"
            >
              <Home className="w-4 h-4" />
            </button>
          </div>

          {/* Nav Links grid */}
          <nav className="space-y-1.5 flex flex-col">
            <button
              onClick={() => setActiveTab("chat")}
              className={`p-3 rounded-xl text-left text-xs font-semibold flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === "chat" 
                  ? "bg-indigo-600/10 border border-indigo-500/20 text-indigo-400" 
                  : "text-slate-400 hover:text-white hover:bg-slate-900/60 border border-transparent"
              }`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Sadie Sohbet Asistanı</span>
            </button>

            <button
              onClick={() => setActiveTab("tasks")}
              className={`p-3 rounded-xl text-left text-xs font-semibold flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === "tasks" 
                  ? "bg-indigo-600/10 border border-indigo-500/20 text-indigo-400" 
                  : "text-slate-400 hover:text-white hover:bg-slate-900/60 border border-transparent"
              }`}
            >
              <CheckSquare className="w-4 h-4 shrink-0" />
              <span>Çalışma Alanı Görevleri</span>
              {tasks.filter(t => !t.completed).length > 0 && (
                <span className="ml-auto text-[9px] font-bold bg-fuchsia-950 text-fuchsia-400 border border-fuchsia-500/30 px-1.5 py-0.2 rounded-full font-mono shrink-0">
                  {tasks.filter(t => !t.completed).length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("scheduler")}
              className={`p-3 rounded-xl text-left text-xs font-semibold flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === "scheduler" 
                  ? "bg-indigo-600/10 border border-indigo-500/20 text-indigo-400" 
                  : "text-slate-400 hover:text-white hover:bg-slate-900/60 border border-transparent"
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Toplantı ve Etkinlik Planlayıcı</span>
              {events.length > 0 && (
                <span className="ml-auto text-[9px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.2 rounded-full font-mono shrink-0">
                  {events.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("news")}
              className={`p-3 rounded-xl text-left text-xs font-semibold flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === "news" 
                  ? "bg-indigo-600/10 border border-indigo-500/20 text-indigo-400" 
                  : "text-slate-400 hover:text-white hover:bg-slate-900/60 border border-transparent"
              }`}
            >
              <Newspaper className="w-4 h-4 shrink-0" />
              <span>Canlı Haber Araştırma</span>
            </button>
          </nav>
        </div>

        {/* Workspace Footer items */}
        <div className="pt-4 border-t border-slate-900 flex flex-col space-y-2 mt-4 text-[10px] text-slate-500">
          <div className="flex items-center justify-between">
            <span className="font-mono">Kullanıcı: gulcanncee</span>
            <button 
              onClick={clearChatHistory}
              className="text-slate-600 hover:text-indigo-400 hover:underline transition-colors shrink-0"
              title="Sohbet Belleğini Sıfırla"
            >
              Geçmişi Temizle
            </button>
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-500 bg-slate-900/40 p-1.5 rounded-lg border border-slate-850">
            <span>Sunucu Proxy Noktası: Port 3000</span>
            <span className="text-emerald-500">Aktif</span>
          </div>
        </div>
      </aside>

      {/* DASHBOARD CENTRAL VIEW FRAME - WITH TRANSITION MOTION */}
      <main id="workspace-canvas" className="flex-grow p-4 md:p-6 flex flex-col overflow-hidden relative">
        <div id="canvas-header" className="flex items-center space-x-2 mb-4 text-slate-400">
          <button 
            onClick={onExitWorkspace}
            className="p-1 px-1.5 rounded-lg hover:bg-slate-900 text-xs flex items-center space-x-1.5 transition-colors cursor-pointer select-none border border-slate-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Wix Giriş Sayfası</span>
          </button>
          <span className="text-xs text-slate-600">/</span>
          <span className="text-xs text-slate-300 font-medium capitalize">
            {activeTab === "chat" ? "Sohbet" : activeTab === "tasks" ? "Görevler" : activeTab === "scheduler" ? "Planlayıcı" : "Haber Akışı"} Bölümü
          </span>
        </div>

        <div className="flex-grow overflow-hidden relative">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {activeTab === "chat" && (
              <ChatPanel
                messages={messages}
                onSendMessage={handleSendMessage}
                onExecuteActions={executeActions}
                isLoading={isChatLoading}
                voiceEnabled={voiceEnabled}
                onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
                currentUserEmail="gulcanncee@gmail.com"
              />
            )}

            {activeTab === "tasks" && (
              <TaskManager
                tasks={tasks}
                onAddTask={handleAddTask}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
              />
            )}

            {activeTab === "scheduler" && (
              <Scheduler
                events={events}
                onAddEvent={handleAddEvent}
                onDeleteEvent={handleDeleteEvent}
              />
            )}

            {activeTab === "news" && (
              <NewsPanel
                currentNews={currentNews}
                onSearchNews={handleSearchNews}
                isLoading={isNewsLoading}
              />
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}

function formatTime(date: Date): string {
  let hrs = date.getHours();
  let mins = date.getMinutes();
  const ampm = hrs >= 12 ? "PM" : "AM";
  hrs = hrs % 12;
  hrs = hrs ? hrs : 12; // first hour
  const minStr = mins < 10 ? `0${mins}` : `${mins}`;
  return `${hrs}:${minStr} ${ampm}`;
}

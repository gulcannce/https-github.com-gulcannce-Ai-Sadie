import React, { useState } from "react";
import { Task } from "../types";
import { 
  CheckSquare, 
  Plus, 
  Trash2, 
  Circle, 
  CheckCircle2, 
  SlidersHorizontal,
  FolderMinus,
  AlertCircle
} from "lucide-react";

interface TaskManagerProps {
  tasks: Task[];
  onAddTask: (title: string, priority: "low" | "medium" | "high") => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskManager({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask
}: TaskManagerProps) {
  const [newTitle, setNewTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle.trim(), priority);
    setNewTitle("");
    setPriority("medium");
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div id="task-manager" className="bg-slate-950 border border-slate-900 rounded-2xl p-6 flex flex-col h-full overflow-hidden">
      {/* Mini Title Banner */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-900 mb-5">
        <div>
          <h3 className="font-display font-medium text-base text-white">Görevlerim</h3>
          <p className="text-[11px] text-slate-400">Çalışma alanı listeniz tam zamanlı otomatik senkronize edilir</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold text-slate-300 font-mono">{completedCount} / {tasks.length} Tamamlandı</span>
          <div className="w-24 h-1.5 bg-slate-900 rounded-full overflow-hidden mt-1 border border-slate-800">
            <div 
              className="bg-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick Adder Inline Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900/40 border border-slate-850 p-2 rounded-xl grid grid-cols-1 sm:grid-cols-12 gap-2 mb-6 focus-within:ring-1 focus-within:ring-indigo-500/30">
        <div className="sm:col-span-7">
          <input
            type="text"
            placeholder="Yapılacak bir taahhüt ekleyin..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full bg-transparent border-0 outline-hidden text-xs text-slate-200 placeholder-slate-500 py-1.5 px-2 focus:ring-0 focus:outline-hidden"
          />
        </div>
        <div className="sm:col-span-3 flex items-center justify-end">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as any)}
            className="bg-slate-950 border border-slate-800 text-slate-400 text-[10px] rounded-lg py-1 px-2.5 outline-hidden hover:text-white transition-colors cursor-pointer focus:ring-1 focus:ring-indigo-500/40"
          >
            <option value="low">Düşük Öncelik</option>
            <option value="medium">Orta Öncelik</option>
            <option value="high">Yüksek Öncelik</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={!newTitle.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-900 disabled:text-slate-600 border disabled:border-slate-800 text-white font-medium py-1.5 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Ekle</span>
          </button>
        </div>
      </form>

      {/* Filter Options */}
      <div className="flex items-center justify-between text-[11px] mb-4 text-slate-400">
        <div className="flex items-center space-x-1">
          <SlidersHorizontal className="w-3 h-3 text-indigo-400" />
          <span>Filtreler:</span>
        </div>
        <div className="flex space-x-1 bg-slate-900/60 p-0.5 rounded-lg border border-slate-850">
          {[
            { key: "all", label: "Hepsi" },
            { key: "active", label: "Aktif" },
            { key: "completed", label: "Tamamlanan" }
          ].map((mode) => (
            <button
              key={mode.key}
              onClick={() => setFilter(mode.key as any)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                filter === mode.key 
                  ? "bg-slate-950 text-indigo-400 font-semibold" 
                  : "hover:text-slate-300"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable list of items */}
      <div className="flex-grow overflow-y-auto space-y-2">
        {filteredTasks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-2 outline-dotted outline-1 outline-slate-850 rounded-xl bg-slate-900/5">
            <FolderMinus className="w-6 h-6 text-slate-600" />
            <p className="text-xs">Bu kritere uygun yapılacak bir görev bulunamadı.</p>
          </div>
        ) : (
          filteredTasks.map((t) => {
            const priorityColors = {
              low: "bg-emerald-950/40 text-emerald-400 border border-emerald-500/20",
              medium: "bg-indigo-950/40 text-indigo-400 border border-indigo-500/20",
              high: "bg-rose-950/40 text-rose-400 border border-rose-500/20",
            };

            const priorityLabels = {
              low: "Düşük",
              medium: "Orta",
              high: "Yüksek",
            };

            return (
              <div
                key={t.id}
                className={`flex items-center justify-between p-3.5 bg-slate-900/30 border border-slate-850/60 rounded-xl group transition-all hover:border-slate-800 ${
                  t.completed ? "opacity-60 bg-slate-950/40" : ""
                }`}
              >
                <div className="flex items-center space-x-3 flex-grow min-w-0">
                  <button
                    onClick={() => onToggleTask(t.id)}
                    className="text-slate-500 hover:text-indigo-400 transition-colors cursor-pointer shrink-0"
                  >
                    {t.completed ? (
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400" />
                    ) : (
                      <Circle className="w-4.5 h-4.5" />
                    )}
                  </button>
                  <span className={`text-xs md:text-sm text-slate-200 truncate pr-2 ${
                    t.completed ? "line-through text-slate-500" : ""
                  }`}>
                    {t.title}
                  </span>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <span className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded-full ${priorityColors[t.priority]}`}>
                    {priorityLabels[t.priority]}
                  </span>
                  
                  <button
                    onClick={() => onDeleteTask(t.id)}
                    className="p-1 px-1.5 rounded-md hover:bg-slate-900 text-slate-500 hover:text-rose-500 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                    title="Görevi kaldır"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

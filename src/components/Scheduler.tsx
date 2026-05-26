import React, { useState } from "react";
import { CalendarEvent } from "../types";
import { 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  CalendarCheck,
  MapPin,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface SchedulerProps {
  events: CalendarEvent[];
  onAddEvent: (title: string, dateStr: string) => void;
  onDeleteEvent: (id: string) => void;
}

export default function Scheduler({
  events,
  onAddEvent,
  onDeleteEvent
}: SchedulerProps) {
  // We'll base our visual calendar on May 2026, as today's date in metadata is May 26, 2026.
  const [selectedDay, setSelectedDay] = useState<number>(26);
  const [newEventTitle, setNewEventTitle] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // May 2026 starts on Friday (Day 5 of the week, where 0=Sunday, 5=Friday)
  const daysInMonth = 31;
  const startOffset = 5; // Friday offset

  const daysGrid: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) {
    daysGrid.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    daysGrid.push(d);
  }

  // Get date string helper (e.g., "2026-05-26")
  const getDateStr = (day: number) => {
    const formattedDay = dStr(day);
    return `2026-05-${formattedDay}`;
  };

  const dStr = (val: number) => {
    return val < 10 ? `0${val}` : `${val}`;
  };

  // Check if a day has any scheduled event
  const getEventsForDay = (day: number) => {
    const dStrValue = getDateStr(day);
    return events.filter((e) => e.time.startsWith(dStrValue));
  };

  const selectedEvents = getEventsForDay(selectedDay);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    
    // Default time is 12:00 PM for manually created events
    const dateValue = `${getDateStr(selectedDay)}T12:00:00`;
    onAddEvent(newEventTitle.trim(), dateValue);
    setNewEventTitle("");
    setShowAddForm(false);
  };

  const weekdays = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

  return (
    <div id="scheduler" className="bg-slate-950 border border-slate-900 rounded-2xl p-6 flex flex-col h-full overflow-hidden">
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-900 mb-5">
        <div>
          <h3 className="font-display font-medium text-base text-white">Akıllı Planlayıcı</h3>
          <p className="text-[11px] text-slate-400">Mayıs 2026 (Seçilen: 2026-05-{dStr(selectedDay)})</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-850 px-2.5 py-1 rounded-lg text-xs flex items-center space-x-1.5 text-indigo-400">
          <CalendarCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-semibold font-mono">{events.length} Etkinlik</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow overflow-hidden">
        
        {/* LEFT GRID PANEL (Calendar Month Layout) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="grid grid-cols-7 text-center text-[10px] font-mono font-medium text-slate-500 uppercase tracking-widest">
            {weekdays.map((w) => (
              <div key={w} className="py-1">{w}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 flex-grow font-sans">
            {daysGrid.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="aspect-square bg-transparent rounded-lg" />;
              }

              const isSelected = selectedDay === day;
              const hasEvents = getEventsForDay(day).length > 0;
              const isToday = day === 26; // May 26, 2026 is today in local metadata

              return (
                <button
                  key={`day-${day}`}
                  onClick={() => {
                    setSelectedDay(day);
                    setShowAddForm(false);
                  }}
                  className={`aspect-square relative rounded-xl text-xs flex flex-col items-center justify-center border transition-all cursor-pointer ${
                    isSelected 
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/10" 
                      : isToday
                      ? "bg-slate-900 border-teal-500/50 text-teal-400"
                      : "bg-slate-900/40 border-slate-900 text-slate-300 hover:border-slate-800 hover:bg-slate-900/80"
                  }`}
                >
                  <span className="font-mono text-xs">{day}</span>
                  
                  {/* Glowing Indicator if day has events and is not selected */}
                  {hasEvents && (
                    <span className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${
                      isSelected ? "bg-white" : isToday ? "bg-teal-400" : "bg-indigo-400"
                    }`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT EVENTS DRAWER PANEL */}
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-900 pt-5 lg:pt-0 lg:pl-6 flex flex-col justify-between overflow-hidden h-full">
          
          <div className="flex-grow overflow-y-auto space-y-3 pr-1">
            <div className="flex items-center justify-between pb-2 border-b border-slate-900/60 mb-2">
              <span className="text-xs font-semibold text-slate-300">
                Mayıs {selectedDay} Gündemi
              </span>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-md text-[10px] transition-colors border border-indigo-500/20 inline-flex items-center space-x-1"
              >
                <span>Yeni Giriş</span>
                <Plus className="w-3 h-3" />
              </button>
            </div>

            {/* Quick manual Adding Dialog */}
            {showAddForm && (
              <form onSubmit={handleSubmit} className="bg-slate-900/50 border border-slate-850 p-3 rounded-xl mb-3 space-y-2.5 animate-float-in">
                <input
                  type="text"
                  placeholder="Görüşme veya Strateji Giriş Başlığı"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs rounded-lg p-2 text-slate-200 outline-hidden placeholder-slate-500 focus:outline-hidden focus:border-indigo-550"
                  required
                />
                <div id="add-form-controls" className="flex justify-end space-x-1.5">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-2.5 py-1 border border-slate-800 text-slate-400 rounded-md text-[10px]"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-[10px] shadow-sm cursor-pointer"
                  >
                    Girişi Kaydet
                  </button>
                </div>
              </form>
            )}

            {/* Event Cards */}
            {selectedEvents.length === 0 ? (
              <div className="h-40 flex flex-col items-center justify-center text-center p-4 text-slate-500 space-y-1 bg-slate-900/10 border border-dashed border-slate-900 rounded-xl">
                <Clock className="w-5 h-5 text-slate-600 mb-1" />
                <span className="text-[11px] font-mono">Planlı kayıt bulunmuyor</span>
                <span className="text-[10px] text-slate-500">Sadie'den sizin için stratejik bir oturum rezerve etmesini isteyin!</span>
              </div>
            ) : (
              selectedEvents.map((evt) => {
                const getEventTimeStr = (t: string) => {
                  if (t.includes("T")) {
                    const timePart = t.split("T")[1];
                    return timePart.substring(0, 5); // e.g. "12:00"
                  }
                  return "Tüm Gün";
                };

                return (
                  <div
                    key={evt.id}
                    className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between group"
                  >
                    <div className="space-y-1 pr-2 min-w-0">
                      <h5 className="font-semibold text-xs text-slate-200 truncate">{evt.title}</h5>
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-mono">
                        <Clock className="w-3 h-3 text-indigo-400" />
                        <span>{getEventTimeStr(evt.time)}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => onDeleteEvent(evt.id)}
                      className="text-slate-500 hover:text-rose-500 p-1.5 rounded-lg hover:bg-slate-950 transition-colors cursor-pointer"
                      title="Etkinliği Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function daySuffix(day: number) {
  if (day === 1) return "1st";
  if (day === 2) return "2nd";
  if (day === 3) return "3rd";
  return `${day}th`;
}

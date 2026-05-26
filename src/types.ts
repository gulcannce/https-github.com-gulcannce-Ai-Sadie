export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  actions?: AppAction[];
}

export interface AppAction {
  type: "add_task" | "add_event" | "search_news";
  taskTitle?: string;
  eventTitle?: string;
  eventTime?: string;
  newsTopic?: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  time: string; // ISO or human readable
  type?: "meeting" | "personal" | "task" | "reminder";
}

export interface NewsArticle {
  topic: string;
  summary: string;
  sources: { title: string; uri: string }[];
  loadedAt: string;
}

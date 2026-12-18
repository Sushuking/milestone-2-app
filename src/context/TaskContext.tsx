"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Task {
  id: number;
  title: string;
  category: string;
  aiPlan: string;
  completed: boolean;
}

interface Quote {
  text: string;
  author: string;
}

interface TaskContextValue {
  tasks: Task[];
  addTask: (title: string, category: string) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  setAiPlan: (id: number, plan: string) => void;
  quote: Quote;
  loadingQuote: boolean;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [quote, setQuote] = useState<Quote>({
    text: "Stay focused and ship it.",
    author: "Unknown",
  });
  const [loadingQuote, setLoadingQuote] = useState(true);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setQuote({ text: data.quote, author: data.author });
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingQuote(false);
      }
    };
    fetchQuote();
  }, []);

  const addTask = (title: string, category: string) => {
    setTasks((prev) => [
      { id: Date.now(), title, category, aiPlan: "", completed: false },
      ...prev,
    ]);
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const setAiPlan = (id: number, plan: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, aiPlan: plan } : t))
    );
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, toggleTask, deleteTask, setAiPlan, quote, loadingQuote }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used inside TaskProvider");
  return ctx;
}
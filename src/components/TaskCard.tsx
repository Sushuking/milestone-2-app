"use client";
import { useState } from "react";
import { Sparkles, Trash2, CheckCircle2, Circle } from "lucide-react";
import type { Task } from "@/context/TaskContext";

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onSetPlan: (id: number, plan: string) => void;
}

export default function TaskCard({ task, onToggle, onDelete, onSetPlan }: TaskCardProps) {
  const [loadingAi, setLoadingAi] = useState(false);

  const handleGeneratePlan = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskTitle: task.title }),
      });
      const data = await res.json();
      onSetPlan(task.id, data.plan);
    } catch {
      onSetPlan(task.id, "Error connecting to AI.");
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
      <div className="flex items-start justify-between gap-3">
        <button onClick={() => onToggle(task.id)} className="mt-1 text-indigo-400">
          {task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
        </button>
        <div className="flex-1">
          <p className={`font-medium ${task.completed ? "line-through text-slate-500" : ""}`}>
            {task.title}
          </p>
          <span className="text-xs bg-slate-800 text-indigo-300 px-2 py-0.5 rounded-full mt-1 inline-block">
            {task.category}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleGeneratePlan}
            disabled={loadingAi}
            className="text-xs bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600/40 px-3 py-1.5 rounded-lg flex items-center gap-1 transition"
          >
            <Sparkles size={14} /> {loadingAi ? "Thinking..." : "AI Breakdown"}
          </button>
          <button onClick={() => onDelete(task.id)} className="text-slate-500 hover:text-rose-400">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {task.aiPlan && (
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-lg p-3 text-sm text-slate-300 whitespace-pre-line">
          {task.aiPlan}
        </div>
      )}
    </div>
  );
}
"use client";
import { useState, FormEvent } from "react";
import { useTasks } from "@/context/TaskContext";
import { PlusCircle } from "lucide-react";

export default function TaskForm() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a task first.");
      return;
    }
    addTask(title, category);
    setTitle("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you need to get done?"
          className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2"
        >
          <option>Study</option>
          <option>Coding</option>
          <option>Personal</option>
        </select>
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition"
        >
          <PlusCircle size={18} /> Add
        </button>
      </div>
      {error && <p className="text-rose-400 text-sm">{error}</p>}
    </form>
  );
}
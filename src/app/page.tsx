"use client";
import { useTasks } from "@/context/TaskContext";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";

export default function Home() {
  const { tasks, toggleTask, deleteTask, setAiPlan, quote, loadingQuote } = useTasks();

  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <header className="text-center space-y-2 py-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          AI Smart Task Planner
        </h1>
        <p className="text-slate-400 text-sm italic">
          {loadingQuote ? "Loading daily inspiration..." : `"${quote.text}" — ${quote.author}`}
        </p>
      </header>

      <TaskForm />

      <section className="space-y-3">
        {tasks.length === 0 ? (
          <p className="text-center text-slate-500 py-8">
            No tasks yet. Add one above and click <strong>AI Breakdown</strong>!
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onSetPlan={setAiPlan}
            />
          ))
        )}
      </section>
    </main>
  );
}
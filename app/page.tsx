"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

type Stats = {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  totalNotes: number;
};

type Filter = "all" | "pending" | "completed";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [serverTime, setServerTime] = useState<string>("");
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);

  async function loadData() {
    setLoading(true);

    const [tasksRes, statsRes, timeRes] = await Promise.all([
      fetch("/api/tasks", { cache: "no-store" }),
      fetch("/api/stats", { cache: "no-store" }),
      fetch("/api/time", { cache: "no-store" })
    ]);

    const tasksJson = await tasksRes.json();
    const statsJson = await statsRes.json();
    const timeJson = await timeRes.json();

    setTasks(tasksJson.tasks ?? []);
    setStats(statsJson);
    setServerTime(timeJson.iso ?? "");
    setLoading(false);
  }

  useEffect(() => {
    void loadData();
  }, []);

  const visibleTasks = useMemo(() => {
    if (filter === "completed") return tasks.filter((task) => task.completed);
    if (filter === "pending") return tasks.filter((task) => !task.completed);
    return tasks;
  }, [tasks, filter]);

  const completionRate = useMemo(() => {
    if (!stats || stats.totalTasks === 0) return 0;
    return Math.round((stats.completedTasks / stats.totalTasks) * 100);
  }, [stats]);

  async function onAddTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const title = newTask.trim();
    if (!title) return;

    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });

    setNewTask("");
    await loadData();
  }

  async function onToggleTask(task: Task) {
    await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed })
    });

    await loadData();
  }

  async function onDeleteTask(id: string) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    await loadData();
  }

  return (
    <main className="app-shell">
      <section className="hero-panel reveal">
        <div>
          <p className="eyebrow">TaskFlow</p>
          <h1>Organizza la giornata senza caos</h1>
          <p className="subtitle">
            Una dashboard semplice per tenere sotto controllo task, progresso e focus del giorno.
          </p>
        </div>

        <div className="hero-meta">
          <p className="label">Stato giornata</p>
          <div className="progress-row">
            <strong>{completionRate}%</strong>
            <span>completato</span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${completionRate}%` }} />
          </div>
          <p className="server-time">
            Ultimo sync: {serverTime ? new Date(serverTime).toLocaleString("it-CH") : "..."}
          </p>
        </div>
      </section>

      <section className="stats-grid reveal" aria-label="Riepilogo">
        <article className="stat-card delay-1">
          <span>Totali</span>
          <strong>{stats?.totalTasks ?? 0}</strong>
        </article>
        <article className="stat-card delay-2">
          <span>Completati</span>
          <strong>{stats?.completedTasks ?? 0}</strong>
        </article>
        <article className="stat-card delay-3">
          <span>In corso</span>
          <strong>{stats?.pendingTasks ?? 0}</strong>
        </article>
        <article className="stat-card delay-4">
          <span>Note</span>
          <strong>{stats?.totalNotes ?? 0}</strong>
        </article>
      </section>

      <section className="task-panel reveal">
        <header className="task-header">
          <div>
            <h2>Le tue task</h2>
            <p className="muted">Aggiungi, completa o elimina rapidamente.</p>
          </div>
          <button className="ghost" onClick={() => void loadData()}>
            Aggiorna
          </button>
        </header>

        <form onSubmit={onAddTask} className="task-form">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Scrivi una nuova task..."
            aria-label="Nuova task"
          />
          <button type="submit">Aggiungi</button>
        </form>

        <div className="filters">
          <button
            className={filter === "all" ? "chip active" : "chip"}
            onClick={() => setFilter("all")}
          >
            Tutte
          </button>
          <button
            className={filter === "pending" ? "chip active" : "chip"}
            onClick={() => setFilter("pending")}
          >
            Da fare
          </button>
          <button
            className={filter === "completed" ? "chip active" : "chip"}
            onClick={() => setFilter("completed")}
          >
            Completate
          </button>
        </div>

        <ul className="task-list">
          {visibleTasks.map((task, index) => (
            <li
              key={task.id}
              className="task-item"
              style={{ animationDelay: `${Math.min(index * 55, 300)}ms` }}
            >
              <label className="task-main">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => void onToggleTask(task)}
                />
                <span className={task.completed ? "done" : ""}>{task.title}</span>
              </label>
              <button className="danger" onClick={() => void onDeleteTask(task.id)}>
                Elimina
              </button>
            </li>
          ))}
        </ul>

        {!loading && visibleTasks.length === 0 && (
          <p className="empty-state">Nessuna task in questa vista.</p>
        )}
      </section>
    </main>
  );
}

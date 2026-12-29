"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadTasks() {
      try {
        const response = await fetch("/api/tasks", {
          signal: controller.signal,
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load tasks.");
        }

        setTasks(data);
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setError(loadError.message || "Unable to load tasks.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadTasks();
    return () => controller.abort();
  }, []);

  async function addTask(event) {
    event.preventDefault();
    const text = task.trim();

    if (!text || isSaving) return;

    setError("");
    setIsSaving(true);

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to save task.");
      }

      setTasks((currentTasks) => [data, ...currentTasks]);
      setTask("");
    } catch (saveError) {
      setError(saveError.message || "Unable to save task.");
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteTask(id) {
    setError("");
    setDeletingId(id);

    try {
      const response = await fetch(`/api/tasks/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Unable to delete task.");
      }

      setTasks((currentTasks) => currentTasks.filter((item) => item.id !== id));
    } catch (deleteError) {
      setError(deleteError.message || "Unable to delete task.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="page">
      <section className="todo">
        <p className="eyebrow">YOUR SPACE</p>
        <h1>Tasks For VPS Test</h1>
        <p className="intro">A little clarity, one task at a time.</p>

        <form className="task-form" onSubmit={addTask}>
          <label className="visually-hidden" htmlFor="task">
            New task
          </label>
          <input
            id="task"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="What needs to get done?"
            autoComplete="off"
            maxLength={200}
          />
          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Add task"}
          </button>
        </form>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <div className="list-heading">
          <h2>Your list</h2>
          <span>{tasks.length}</span>
        </div>

        {isLoading ? (
          <p className="empty-state">Loading your tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty-state">Your list is clear. Add your first task.</p>
        ) : (
          <ul className="task-list">
            {tasks.map((item) => (
              <li key={item.id}>
                <span>{item.text}</span>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => deleteTask(item.id)}
                  disabled={deletingId === item.id}
                  aria-label={`Delete ${item.text}`}
                >
                  {deletingId === item.id ? "Deleting..." : "Delete"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

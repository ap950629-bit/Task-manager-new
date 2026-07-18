"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, CheckCircle, Circle, Edit2 } from "lucide-react";

type Task = {
  id: string;
  title: string;
  description: string | null;
  isCompleted: boolean;
  priority: string;
  category: string;
};

export default function TaskManagerPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskCategory, setNewTaskCategory] = useState("WORK");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/tasks");
      const data = await res.json();
      setTasks(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;

    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTaskTitle, category: newTaskCategory })
      });
      const data = await res.json();
      setTasks([data, ...tasks]);
      setNewTaskTitle("");
    } catch (e) {
      console.error(e);
    }
  };

  const toggleTask = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch("/api/tasks", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isCompleted: !currentStatus })
      });
      const updated = await res.json();
      setTasks(tasks.map(t => t.id === id ? updated : t));
    } catch (e) {
      console.error(e);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await fetch(`/api/tasks?id=${id}`, { method: "DELETE" });
      setTasks(tasks.filter(t => t.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="flex-center" style={{ minHeight: "60vh" }}>Loading tasks...</div>;

  return (
    <div className="animate-fade-in" style={{ padding: "1rem", maxWidth: "1000px", margin: "0 auto" }}>
      <header className="flex-between" style={{ marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Task Manager</h1>
          <p className="text-muted">Organize your work and maintain balance.</p>
        </div>
      </header>

      {/* Add Task Form */}
      <div className="glass" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
        <form onSubmit={addTask} style={{ display: "flex", gap: "1rem", alignItems: "flex-end" }}>
          <div className="input-group" style={{ flex: 2, marginBottom: 0 }}>
            <label className="input-label">I need to...</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g., Prepare quarterly presentation" 
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              required
            />
          </div>
          <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
            <label className="input-label">Category</label>
            <select 
              className="input-field" 
              value={newTaskCategory}
              onChange={(e) => setNewTaskCategory(e.target.value)}
            >
              <option value="WORK">Work</option>
              <option value="STUDY">Study</option>
              <option value="PERSONAL">Personal</option>
              <option value="GENERAL">General</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ padding: "13px 24px" }}>
            <Plus size={18} /> Add Task
          </button>
        </form>
      </div>

      {/* Task List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {tasks.map(task => (
          <div 
            key={task.id} 
            className="glass flex-between" 
            style={{ 
              padding: "1.25rem", 
              opacity: task.isCompleted ? 0.7 : 1,
              transition: "var(--transition)"
            }}
          >
            <div className="flex-center" style={{ gap: "16px", justifyContent: "flex-start" }}>
              <button 
                onClick={() => toggleTask(task.id, task.isCompleted)}
                style={{ color: task.isCompleted ? "var(--primary)" : "var(--text-secondary)" }}
              >
                {task.isCompleted ? <CheckCircle size={24} /> : <Circle size={24} />}
              </button>
              <div>
                <h3 style={{ 
                  fontSize: "1.1rem", 
                  fontWeight: "500",
                  textDecoration: task.isCompleted ? "line-through" : "none",
                  color: task.isCompleted ? "var(--text-secondary)" : "var(--text-primary)"
                }}>
                  {task.title}
                </h3>
                <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
                  <span className="text-sm" style={{ 
                    padding: "2px 8px", 
                    background: "rgba(100, 116, 139, 0.1)", 
                    borderRadius: "4px",
                    color: "var(--text-secondary)"
                  }}>
                    {task.category}
                  </span>
                  <span className="text-sm text-muted">
                    Priority: {task.priority}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-center" style={{ gap: "8px" }}>
              <button className="btn btn-ghost" style={{ padding: "8px" }}>
                <Edit2 size={18} />
              </button>
              <button 
                className="btn btn-ghost" 
                style={{ padding: "8px", color: "#ef4444" }}
                onClick={() => deleteTask(task.id)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

        {tasks.length === 0 && !loading && (
          <div className="flex-center flex-col glass" style={{ padding: "4rem", color: "var(--text-secondary)", gap: "1rem", textAlign: "center" }}>
            <CheckCircle size={48} style={{ opacity: 0.5, color: "var(--accent)" }} />
            <h3 style={{ fontSize: "1.25rem", color: "var(--text-primary)" }}>All caught up!</h3>
            <p>Your task list is empty. Add a new task to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}

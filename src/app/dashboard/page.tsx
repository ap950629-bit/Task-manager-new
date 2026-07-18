import { ensureGuestUser, prisma } from "@/lib/prisma";
import { CheckCircle, Clock, Calendar as CalendarIcon, TrendingUp, Sun } from "lucide-react";
import Link from "next/link";

// Force dynamic rendering so this page always has a live DB connection
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  // Ensure guest user exists in DB before any queries
  await ensureGuestUser();

  const userId = "guest";

  let tasks: any[] = [];
  let totalTasks = 0;
  let completedTasks = 0;

  try {
    tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
    });
    totalTasks = await prisma.task.count({ where: { userId } });
    completedTasks = await prisma.task.count({ where: { userId, isCompleted: true } });
  } catch (e) {
    console.error("DB error on dashboard:", e);
  }

  const pendingTasks = totalTasks - completedTasks;
  const productivityScore =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="animate-fade-in" style={{ padding: "1rem" }}>
      {/* Header */}
      <header className="flex-between" style={{ marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>
            {greeting},{" "}
            <span className="text-gradient">Guest User</span> 👋
          </h1>
          <p className="text-muted">Here is your daily summary.</p>
        </div>
        <div
          className="glass-panel flex-center"
          style={{ padding: "10px 20px", gap: "10px" }}
        >
          <Sun size={20} color="#eab308" />
          <span className="font-bold">Sunny</span>
        </div>
      </header>

      {/* Stats Widgets */}
      <div
        className="grid-cols-3"
        style={{
          marginBottom: "2rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        }}
      >
        <div
          className="glass flex-center flex-col"
          style={{ padding: "1.5rem", alignItems: "flex-start", gap: "10px" }}
        >
          <div
            className="flex-center"
            style={{
              background: "rgba(140, 123, 112, 0.1)",
              color: "var(--primary)",
              padding: "10px",
              borderRadius: "50%",
            }}
          >
            <CheckCircle size={24} />
          </div>
          <h3 className="text-muted text-sm uppercase">Completed Tasks</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{completedTasks}</p>
        </div>

        <div
          className="glass flex-center flex-col"
          style={{ padding: "1.5rem", alignItems: "flex-start", gap: "10px" }}
        >
          <div
            className="flex-center"
            style={{
              background: "rgba(245, 158, 11, 0.1)",
              color: "#f59e0b",
              padding: "10px",
              borderRadius: "50%",
            }}
          >
            <Clock size={24} />
          </div>
          <h3 className="text-muted text-sm uppercase">Pending Tasks</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{pendingTasks}</p>
        </div>

        <div
          className="glass flex-center flex-col"
          style={{ padding: "1.5rem", alignItems: "flex-start", gap: "10px" }}
        >
          <div
            className="flex-center"
            style={{
              background: "rgba(140, 123, 112, 0.1)",
              color: "var(--primary)",
              padding: "10px",
              borderRadius: "50%",
            }}
          >
            <TrendingUp size={24} />
          </div>
          <h3 className="text-muted text-sm uppercase">Productivity Score</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{productivityScore}%</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid-cols-2" style={{ gridTemplateColumns: "2fr 1fr" }}>
        {/* Recent Tasks */}
        <div className="glass" style={{ padding: "2rem" }}>
          <div className="flex-between" style={{ marginBottom: "1.5rem" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: "bold" }}>
              Recent Tasks
            </h2>
            <Link
              href="/dashboard/tasks"
              className="text-sm"
              style={{ color: "var(--primary)", fontWeight: "500" }}
            >
              View All →
            </Link>
          </div>

          {tasks.length === 0 ? (
            <div
              className="flex-center flex-col"
              style={{
                padding: "3rem 0",
                color: "var(--text-secondary)",
                gap: "1rem",
              }}
            >
              <CalendarIcon size={48} style={{ opacity: 0.5 }} />
              <p>No tasks yet. Let's get started!</p>
              <Link href="/dashboard/tasks" className="btn btn-primary">
                Create a Task
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {tasks.map((task: any) => (
                <div
                  key={task.id}
                  className="glass-panel flex-between"
                  style={{ padding: "1rem", borderRadius: "var(--radius-sm)" }}
                >
                  <div
                    className="flex-center"
                    style={{ gap: "12px", justifyContent: "flex-start" }}
                  >
                    <div
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "4px",
                        border: "2px solid var(--primary)",
                        background: task.isCompleted ? "var(--primary)" : "transparent",
                      }}
                    />
                    <span
                      style={{
                        textDecoration: task.isCompleted ? "line-through" : "none",
                        color: task.isCompleted
                          ? "var(--text-secondary)"
                          : "inherit",
                      }}
                    >
                      {task.title}
                    </span>
                  </div>
                  <span
                    className="text-sm"
                    style={{
                      padding: "4px 8px",
                      background: "rgba(140, 123, 112, 0.1)",
                      borderRadius: "4px",
                    }}
                  >
                    {task.category}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Daily Wellness Widget */}
        <div
          className="glass"
          style={{
            padding: "2rem",
            background:
              "linear-gradient(135deg, rgba(140, 123, 112, 0.08), rgba(214, 211, 209, 0.15))",
          }}
        >
          <h2 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1rem" }}>
            Daily Wellness Tip 🌿
          </h2>
          <p
            style={{
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              fontStyle: "italic",
              marginBottom: "2rem",
            }}
          >
            "Take 5 deep breaths before starting your next task. It clears
            the mind and lowers cortisol levels."
          </p>
          <div className="flex-center">
            <Link
              href="/dashboard/wellness"
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              Start Breathing Exercise
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, CheckSquare, Calendar, Brain, HeartPulse, LogOut } from "lucide-react";
import AIAssistant from "@/components/AIAssistant";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside 
        className="glass" 
        style={{ 
          width: "260px", 
          margin: "1rem", 
          borderRadius: "var(--radius-lg)",
          display: "flex",
          flexDirection: "column",
          padding: "2rem 1rem",
          position: "sticky",
          top: "1rem",
          height: "calc(100vh - 2rem)"
        }}
      >
        <div style={{ marginBottom: "2rem", padding: "0 1rem" }}>
          <h2 className="text-gradient" style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Equilibrium</h2>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
          <Link href="/dashboard" className="btn btn-ghost" style={{ justifyContent: "flex-start" }}>
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link href="/dashboard/tasks" className="btn btn-ghost" style={{ justifyContent: "flex-start" }}>
            <CheckSquare size={18} /> Task Manager
          </Link>
          <Link href="/dashboard/calendar" className="btn btn-ghost" style={{ justifyContent: "flex-start" }}>
            <Calendar size={18} /> Calendar
          </Link>
          <Link href="/dashboard/ai" className="btn btn-ghost" style={{ justifyContent: "flex-start" }}>
            <Brain size={18} /> AI Assistant
          </Link>
          <Link href="/dashboard/wellness" className="btn btn-ghost" style={{ justifyContent: "flex-start" }}>
            <HeartPulse size={18} /> Stress Relief
          </Link>
        </nav>

        <div style={{ marginTop: "auto", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
          <div className="flex-center" style={{ gap: "10px", padding: "0.5rem 1rem", justifyContent: "flex-start", marginBottom: "1rem" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
              G
            </div>
            <div>
              <p className="font-bold text-sm">Guest User</p>
              <p className="text-muted" style={{ fontSize: "0.75rem" }}>Premium Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "1rem 2rem 1rem 0" }}>
        {children}
      </main>

      <AIAssistant />
    </div>
  );
}

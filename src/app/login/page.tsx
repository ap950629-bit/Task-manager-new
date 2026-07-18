"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock, Mail, Leaf } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        ...data,
        redirect: false
      });

      if (res?.error) {
        setError(res.error);
        setLoading(false);
      } else if (res?.ok) {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("An error occurred");
      setLoading(false);
    }
  };

  return (
    <div className="flex-center animate-fade-in" style={{ minHeight: "100vh", padding: "2rem" }}>
      <div className="grid-cols-2 glass" style={{ maxWidth: "900px", width: "100%", overflow: "hidden", alignItems: "stretch" }}>
        
        {/* Left Side: Illustration / Brand */}
        <div 
          className="flex-center flex-col" 
          style={{ 
            backgroundColor: "var(--primary)", 
            color: "white",
            padding: "3rem",
            position: "relative"
          }}
        >
          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            <Leaf size={64} style={{ marginBottom: "1.5rem", margin: "0 auto" }} />
            <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Welcome Back</h2>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>
              Continue your journey towards a balanced mind and productive life.
            </p>
          </div>
          {/* Decorative shapes */}
          <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "150px", height: "150px", borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
          <div style={{ position: "absolute", bottom: "-80px", right: "-20px", width: "200px", height: "200px", borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
        </div>

        {/* Right Side: Form */}
        <div style={{ padding: "3rem 2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ marginBottom: "2rem", textAlign: "center" }}>
            <h3 style={{ fontSize: "1.8rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Sign In</h3>
            <p className="text-muted text-sm">Access your Equilibrium account</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div style={{ padding: "10px", backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem", textAlign: "center" }}>
                {error}
              </div>
            )}
            
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                <input 
                  type="email" 
                  className="input-field" 
                  style={{ paddingLeft: "40px" }}
                  placeholder="you@example.com" 
                  value={data.email}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <div className="flex-between">
                <label className="input-label">Password</label>
                <Link href="#" className="text-sm" style={{ color: "var(--primary)" }}>Forgot password?</Link>
              </div>
              <div style={{ position: "relative" }}>
                <Lock size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                <input 
                  type="password" 
                  className="input-field" 
                  style={{ paddingLeft: "40px" }}
                  placeholder="••••••••" 
                  value={data.password}
                  onChange={(e) => setData({ ...data, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="flex-center" style={{ justifyContent: "flex-start", gap: "8px", marginBottom: "24px" }}>
              <input type="checkbox" id="remember" style={{ accentColor: "var(--primary)" }} />
              <label htmlFor="remember" className="text-sm text-muted">Remember me</label>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: "100%", padding: "12px" }}
              disabled={loading}
            >
              {loading ? "Signing in..." : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted" style={{ marginTop: "2rem" }}>
            Don't have an account? <Link href="/signup" style={{ color: "var(--primary)", fontWeight: "600" }}>Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

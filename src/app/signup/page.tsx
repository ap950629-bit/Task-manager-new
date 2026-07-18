"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock, Mail, User, ShieldCheck } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const calculatePasswordStrength = (pass: string) => {
    let strength = 0;
    if (pass.length > 5) strength += 25;
    if (pass.length > 7) strength += 25;
    if (/[A-Z]/.test(pass)) strength += 25;
    if (/[0-9]/.test(pass)) strength += 25;
    return strength;
  };

  const strength = calculatePasswordStrength(data.password);
  
  const getStrengthColor = () => {
    if (strength <= 25) return "#ef4444";
    if (strength <= 50) return "#eab308";
    if (strength <= 75) return "#3b82f6";
    return "#10B981";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        throw new Error("Registration failed");
      }

      router.push("/login");
    } catch (err) {
      setError("An error occurred during registration");
      setLoading(false);
    }
  };

  return (
    <div className="flex-center animate-fade-in" style={{ minHeight: "100vh", padding: "2rem" }}>
      <div className="grid-cols-2 glass" style={{ maxWidth: "900px", width: "100%", overflow: "hidden", alignItems: "stretch" }}>
        
        {/* Left Side: Form */}
        <div style={{ padding: "3rem 2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ marginBottom: "2rem", textAlign: "center" }}>
            <h3 style={{ fontSize: "1.8rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Create Account</h3>
            <p className="text-muted text-sm">Join Equilibrium and balance your life</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div style={{ padding: "10px", backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444", borderRadius: "8px", marginBottom: "16px", fontSize: "0.875rem", textAlign: "center" }}>
                {error}
              </div>
            )}
            
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <div style={{ position: "relative" }}>
                <User size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                <input 
                  type="text" 
                  className="input-field" 
                  style={{ paddingLeft: "40px" }}
                  placeholder="John Doe" 
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  required
                />
              </div>
            </div>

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

            <div className="input-group" style={{ marginBottom: "8px" }}>
              <label className="input-label">Password</label>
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
            
            {/* Password Strength Meter */}
            {data.password.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "4px", height: "4px", marginBottom: "6px" }}>
                  {[1, 2, 3, 4].map((level) => (
                    <div 
                      key={level} 
                      style={{ 
                        flex: 1, 
                        borderRadius: "2px", 
                        backgroundColor: strength >= level * 25 ? getStrengthColor() : "var(--border)",
                        transition: "all 0.3s ease"
                      }} 
                    />
                  ))}
                </div>
                <p style={{ fontSize: "0.75rem", color: getStrengthColor(), textAlign: "right" }}>
                  {strength <= 25 && "Weak"}
                  {strength > 25 && strength <= 50 && "Fair"}
                  {strength > 50 && strength <= 75 && "Good"}
                  {strength > 75 && "Strong"}
                </p>
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: "100%", padding: "12px", marginTop: "10px" }}
              disabled={loading || strength < 50}
            >
              {loading ? "Creating account..." : (
                <>Sign Up <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted" style={{ marginTop: "2rem" }}>
            Already have an account? <Link href="/login" style={{ color: "var(--primary)", fontWeight: "600" }}>Sign in</Link>
          </p>
        </div>

        {/* Right Side: Illustration / Brand */}
        <div 
          className="flex-center flex-col" 
          style={{ 
            backgroundColor: "var(--secondary)", 
            color: "var(--text-primary)",
            padding: "3rem",
            position: "relative"
          }}
        >
          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            <ShieldCheck size={64} style={{ marginBottom: "1.5rem", margin: "0 auto", color: "var(--primary)" }} />
            <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Secure & Private</h2>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>
              Your mental wellness and task data is encrypted and completely private.
            </p>
          </div>
          {/* Decorative shapes */}
          <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "150px", height: "150px", borderRadius: "50%", background: "rgba(255,255,255,0.4)" }} />
          <div style={{ position: "absolute", bottom: "-80px", left: "-20px", width: "200px", height: "200px", borderRadius: "50%", background: "rgba(255,255,255,0.3)" }} />
        </div>
      </div>
    </div>
  );
}

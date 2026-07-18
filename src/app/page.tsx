"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf } from "lucide-react";

const QUOTES = [
  "Small steps every day lead to big achievements.",
  "A calm mind creates a productive life.",
  "Progress, not perfection.",
  "Take care of your mind while chasing your dreams.",
];

export default function SplashScreen() {
  const router = useRouter();
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Select a random quote on mount
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);

    // Redirect to dashboard after 3.5 seconds
    const timer = setTimeout(() => {
      router.push("/dashboard");
    }, 3500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex-center flex-col animate-fade-in" style={{ minHeight: "100vh" }}>
      <div className="glass flex-center flex-col" style={{ padding: "3rem 4rem", maxWidth: "600px", textAlign: "center" }}>
        <div style={{ marginBottom: "1.5rem", color: "var(--primary)" }}>
          <Leaf size={64} className="animate-pulse" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-gradient" style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
          Equilibrium
        </h1>
        
        <p className="text-muted font-bold" style={{ fontSize: "1.1rem", marginBottom: "2rem" }}>
          Balance Your Work. Balance Your Mind.
        </p>
        
        <div 
          className="glass-panel" 
          style={{ 
            padding: "1.5rem", 
            marginTop: "1rem",
            borderLeft: "4px solid var(--accent)"
          }}
        >
          <p style={{ fontStyle: "italic", color: "var(--text-secondary)" }}>
            "{quote}"
          </p>
        </div>
      </div>
    </div>
  );
}

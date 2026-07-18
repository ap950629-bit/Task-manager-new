"use client";

import { useState } from "react";
import { Heart, Activity, Wind, Coffee, Moon, Sun } from "lucide-react";

export default function WellnessPage() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [breathing, setBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState("Inhale"); // Inhale, Hold, Exhale
  
  const startBreathing = () => {
    setBreathing(true);
    let phase = 0;
    const phases = ["Inhale", "Hold", "Exhale", "Hold"];
    const timings = [4000, 4000, 4000, 4000]; // Box breathing (4s each)
    
    setBreathPhase(phases[0]);
    
    const interval = setInterval(() => {
      phase = (phase + 1) % phases.length;
      setBreathPhase(phases[phase]);
    }, 4000);

    setTimeout(() => {
      clearInterval(interval);
      setBreathing(false);
      setBreathPhase("Inhale");
    }, 48000); // 3 minutes total
  };

  const moods = [
    { rating: 1, emoji: "😢", label: "Stressed" },
    { rating: 2, emoji: "😕", label: "Overwhelmed" },
    { rating: 3, emoji: "😐", label: "Neutral" },
    { rating: 4, emoji: "🙂", label: "Good" },
    { rating: 5, emoji: "🤩", label: "Excellent" }
  ];

  return (
    <div className="animate-fade-in" style={{ padding: "1rem", maxWidth: "1000px", margin: "0 auto" }}>
      <header className="flex-between" style={{ marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "10px" }}>
            Stress Relief Center <Heart color="var(--accent)" fill="var(--accent)" />
          </h1>
          <p className="text-muted">Take a moment for yourself. Track your mood and find your center.</p>
        </div>
      </header>

      <div className="grid-cols-2" style={{ gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        {/* Mood Tracker */}
        <div className="glass flex-center flex-col" style={{ padding: "3rem", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "0.5rem" }}>How are you feeling?</h2>
          <p className="text-muted" style={{ marginBottom: "2rem" }}>Log your daily mood to help Equilibrium AI adjust your tasks.</p>
          
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
            {moods.map(mood => (
              <button
                key={mood.rating}
                onClick={() => setSelectedMood(mood.rating)}
                className="glass-panel"
                style={{
                  padding: "1rem",
                  border: selectedMood === mood.rating ? "2px solid var(--primary)" : "1px solid var(--border)",
                  transform: selectedMood === mood.rating ? "scale(1.1)" : "scale(1)",
                  transition: "var(--transition)",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  background: selectedMood === mood.rating ? "rgba(79, 70, 229, 0.1)" : "var(--surface)"
                }}
              >
                <span style={{ fontSize: "2.5rem" }}>{mood.emoji}</span>
                <span className="text-sm font-bold">{mood.label}</span>
              </button>
            ))}
          </div>

          <div style={{ width: "100%" }}>
            <textarea 
              className="input-field" 
              placeholder="Any notes about your day? (Optional)" 
              style={{ minHeight: "100px", resize: "none", marginBottom: "1rem" }}
            />
            <button className="btn btn-primary" style={{ width: "100%" }} disabled={!selectedMood}>
              Log Mood
            </button>
          </div>
        </div>

        {/* Guided Breathing */}
        <div className="glass flex-center flex-col" style={{ padding: "3rem", textAlign: "center", background: "linear-gradient(180deg, var(--surface) 0%, rgba(125, 211, 252, 0.1) 100%)" }}>
          <Wind size={40} color="var(--secondary)" style={{ marginBottom: "1rem" }} />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "0.5rem" }}>Box Breathing</h2>
          <p className="text-muted" style={{ marginBottom: "2rem" }}>A powerful technique to lower stress and regain focus.</p>

          <div style={{ 
            position: "relative", 
            width: "200px", 
            height: "200px", 
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            {/* Breathing Circle Animation */}
            <div style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "rgba(125, 211, 252, 0.3)",
              transition: "transform 4s linear",
              transform: breathing 
                ? (breathPhase === "Inhale" ? "scale(1.5)" : breathPhase === "Exhale" ? "scale(1)" : "scale(1.5)") 
                : "scale(1)"
            }} />
            
            {/* Center static circle */}
            <div className="glass flex-center" style={{ 
              width: "120px", 
              height: "120px", 
              borderRadius: "50%",
              background: "var(--background)",
              zIndex: 1,
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
            }}>
              <span style={{ fontSize: "1.25rem", fontWeight: "bold", color: "var(--primary)" }}>
                {breathing ? breathPhase : "Ready?"}
              </span>
            </div>
          </div>

          <button 
            className="btn btn-primary" 
            onClick={startBreathing}
            disabled={breathing}
            style={{ width: "100%", maxWidth: "200px", background: "var(--secondary)", color: "#0F172A" }}
          >
            {breathing ? "In Progress..." : "Start Exercise"}
          </button>
        </div>
      </div>
      
      {/* Analytics Mini View */}
      <div className="glass" style={{ marginTop: "2rem", padding: "2rem" }}>
        <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "10px" }}>
          <Activity size={20} color="var(--primary)" /> Wellness Insights
        </h3>
        <div className="grid-cols-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          <div className="glass-panel flex-center flex-col" style={{ padding: "1.5rem" }}>
            <Sun size={24} color="#f59e0b" style={{ marginBottom: "10px" }} />
            <h4 className="text-muted text-sm">Average Mood</h4>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Good 🙂</p>
          </div>
          <div className="glass-panel flex-center flex-col" style={{ padding: "1.5rem" }}>
            <Coffee size={24} color="#8b5cf6" style={{ marginBottom: "10px" }} />
            <h4 className="text-muted text-sm">Burnout Risk</h4>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--accent)" }}>Low</p>
          </div>
          <div className="glass-panel flex-center flex-col" style={{ padding: "1.5rem" }}>
            <Moon size={24} color="#6366f1" style={{ marginBottom: "10px" }} />
            <h4 className="text-muted text-sm">Focus Time</h4>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>12h 30m</p>
          </div>
        </div>
      </div>
    </div>
  );
}

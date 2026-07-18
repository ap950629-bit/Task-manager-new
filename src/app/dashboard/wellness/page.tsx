"use client";

import { useState } from "react";
import { Heart, Activity, Wind, Coffee, Moon, Sun } from "lucide-react";

const WELLNESS_TIPS = [
  "Take 5 deep breaths before starting your next task.",
  "A short walk can boost your mood and creativity.",
  "Drink a glass of water. Hydration improves focus.",
  "Stretch for 2 minutes. Your body will thank you.",
];

export default function WellnessPage() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [moodNotes, setMoodNotes] = useState("");
  const [moodSaved, setMoodSaved] = useState(false);
  const [savingMood, setSavingMood] = useState(false);
  const [breathing, setBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState("Ready");
  const [breathProgress, setBreathProgress] = useState(0);

  const moods = [
    { rating: 1, emoji: "😢", label: "Stressed" },
    { rating: 2, emoji: "😕", label: "Low" },
    { rating: 3, emoji: "😐", label: "Neutral" },
    { rating: 4, emoji: "🙂", label: "Good" },
    { rating: 5, emoji: "🤩", label: "Great" },
  ];

  const saveMood = async () => {
    if (!selectedMood) return;
    setSavingMood(true);
    try {
      const res = await fetch("/api/moods", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: selectedMood, notes: moodNotes }),
      });
      if (res.ok) {
        setMoodSaved(true);
        setMoodNotes("");
        setTimeout(() => setMoodSaved(false), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSavingMood(false);
    }
  };

  const startBreathing = () => {
    setBreathing(true);
    const phases = [
      { name: "Inhale", duration: 4 },
      { name: "Hold", duration: 4 },
      { name: "Exhale", duration: 4 },
      { name: "Hold", duration: 4 },
    ];
    let phaseIndex = 0;
    let elapsed = 0;
    const totalCycles = 3;
    const totalDuration = totalCycles * phases.reduce((a, p) => a + p.duration, 0);
    let totalElapsed = 0;

    setBreathPhase(phases[0].name);

    const interval = setInterval(() => {
      elapsed++;
      totalElapsed++;

      const currentPhase = phases[phaseIndex];
      if (elapsed >= currentPhase.duration) {
        elapsed = 0;
        phaseIndex = (phaseIndex + 1) % phases.length;
        setBreathPhase(phases[phaseIndex].name);
      }

      setBreathProgress(Math.round((totalElapsed / totalDuration) * 100));

      if (totalElapsed >= totalDuration) {
        clearInterval(interval);
        setBreathing(false);
        setBreathPhase("Complete ✓");
        setTimeout(() => setBreathPhase("Ready"), 2000);
      }
    }, 1000);
  };

  const getBreathScale = () => {
    if (!breathing) return "scale(1)";
    if (breathPhase === "Inhale") return "scale(1.5)";
    if (breathPhase === "Exhale") return "scale(0.8)";
    return "scale(1.5)";
  };

  return (
    <div className="animate-fade-in" style={{ padding: "1rem", maxWidth: "1000px", margin: "0 auto" }}>
      <header style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "10px" }}>
          Stress Relief Center <Heart color="var(--primary)" fill="var(--primary)" size={28} />
        </h1>
        <p className="text-muted">Take a moment for yourself. Track your mood and breathe.</p>
      </header>

      <div className="grid-cols-2" style={{ gap: "2rem", marginBottom: "2rem" }}>
        {/* Mood Tracker */}
        <div className="glass flex-center flex-col" style={{ padding: "2.5rem", textAlign: "center", gap: "1rem" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>How are you feeling?</h2>
          <p className="text-muted text-sm">Log your mood daily to track your mental wellness.</p>

          {moodSaved && (
            <div style={{ padding: "10px 20px", background: "rgba(140, 123, 112, 0.1)", borderRadius: "var(--radius-md)", color: "var(--primary)", fontWeight: "600" }}>
              ✅ Mood saved successfully!
            </div>
          )}

          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            {moods.map((mood) => (
              <button
                key={mood.rating}
                onClick={() => setSelectedMood(mood.rating)}
                style={{
                  padding: "1rem",
                  borderRadius: "var(--radius-md)",
                  border: selectedMood === mood.rating ? "2px solid var(--primary)" : "1px solid var(--border)",
                  background: selectedMood === mood.rating ? "rgba(140, 123, 112, 0.1)" : "var(--surface)",
                  transform: selectedMood === mood.rating ? "scale(1.08)" : "scale(1)",
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "6px",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span style={{ fontSize: "2rem" }}>{mood.emoji}</span>
                <span className="text-sm font-bold">{mood.label}</span>
              </button>
            ))}
          </div>

          <textarea
            className="input-field"
            placeholder="How was your day? (optional)"
            value={moodNotes}
            onChange={(e) => setMoodNotes(e.target.value)}
            style={{ minHeight: "80px", resize: "none", width: "100%" }}
          />

          <button
            className="btn btn-primary"
            style={{ width: "100%", padding: "12px" }}
            disabled={!selectedMood || savingMood}
            onClick={saveMood}
          >
            {savingMood ? "Saving..." : "Log My Mood"}
          </button>
        </div>

        {/* Guided Breathing */}
        <div className="glass flex-center flex-col" style={{ padding: "2.5rem", textAlign: "center", gap: "1.5rem" }}>
          <Wind size={36} color="var(--primary)" />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Box Breathing</h2>
          <p className="text-muted text-sm">4-4-4-4 breathing to reduce anxiety and improve focus.</p>

          {/* Animated Circle */}
          <div style={{ position: "relative", width: "180px", height: "180px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "rgba(140, 123, 112, 0.15)",
              transition: "transform 4s ease-in-out",
              transform: getBreathScale(),
            }} />
            <div style={{
              position: "absolute",
              width: "70%",
              height: "70%",
              borderRadius: "50%",
              background: "rgba(140, 123, 112, 0.1)",
              transition: "transform 4s ease-in-out",
              transform: getBreathScale(),
            }} />
            <div className="glass flex-center" style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              zIndex: 1,
            }}>
              <span style={{ fontSize: "1rem", fontWeight: "bold", color: "var(--primary)" }}>
                {breathPhase}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          {breathing && (
            <div style={{ width: "100%", height: "4px", background: "var(--border)", borderRadius: "2px", overflow: "hidden" }}>
              <div style={{
                height: "100%",
                width: `${breathProgress}%`,
                background: "var(--primary)",
                transition: "width 1s linear",
                borderRadius: "2px",
              }} />
            </div>
          )}

          <button
            className="btn btn-primary"
            onClick={startBreathing}
            disabled={breathing}
            style={{ width: "100%", maxWidth: "220px" }}
          >
            {breathing ? "Breathing in progress..." : "Start 3-Minute Session"}
          </button>
        </div>
      </div>

      {/* Wellness Tips */}
      <div className="glass" style={{ padding: "2rem" }}>
        <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "10px" }}>
          <Activity size={20} color="var(--primary)" /> Wellness Insights
        </h3>
        <div className="grid-cols-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          <div className="glass-panel flex-center flex-col" style={{ padding: "1.5rem", gap: "10px" }}>
            <Sun size={24} color="#f59e0b" />
            <h4 className="text-muted text-sm">Daily Tip</h4>
            <p style={{ fontSize: "0.85rem", textAlign: "center", lineHeight: 1.5 }}>
              {WELLNESS_TIPS[new Date().getDay() % WELLNESS_TIPS.length]}
            </p>
          </div>
          <div className="glass-panel flex-center flex-col" style={{ padding: "1.5rem", gap: "10px" }}>
            <Coffee size={24} color="var(--primary)" />
            <h4 className="text-muted text-sm">Burnout Risk</h4>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--accent)" }}>Low</p>
          </div>
          <div className="glass-panel flex-center flex-col" style={{ padding: "1.5rem", gap: "10px" }}>
            <Moon size={24} color="var(--primary)" />
            <h4 className="text-muted text-sm">Mental Wellness</h4>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Good 🌿</p>
          </div>
        </div>
      </div>
    </div>
  );
}

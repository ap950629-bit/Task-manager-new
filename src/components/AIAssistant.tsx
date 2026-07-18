"use client";

import { useState } from "react";
import { MessageSquare, X, Send, BrainCircuit } from "lucide-react";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm Equilibrium AI. I can help you plan your day, break down tasks, or guide you through a stress relief exercise. How can I help?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");

    // Mock AI response
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: "assistant", 
        content: "I've noted that! Since I am currently operating in offline mode, I can't generate a dynamic response right now. Please configure my API key to unlock my full potential!" 
      }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="glass"
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--primary)",
          color: "white",
          boxShadow: "0 10px 25px rgba(79, 70, 229, 0.4)",
          zIndex: 1000,
          opacity: isOpen ? 0 : 1,
          transform: isOpen ? "scale(0.8)" : "scale(1)",
          transition: "var(--transition)",
          pointerEvents: isOpen ? "none" : "auto"
        }}
      >
        <MessageSquare size={28} />
      </button>

      {/* Chat Window */}
      <div 
        className="glass"
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          width: "380px",
          height: "600px",
          maxHeight: "80vh",
          borderRadius: "var(--radius-lg)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          zIndex: 1001,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? "translateY(0)" : "translateY(20px)",
          pointerEvents: isOpen ? "auto" : "none",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        }}
      >
        {/* Header */}
        <div className="flex-between" style={{ padding: "1.25rem", background: "var(--primary)", color: "white" }}>
          <div className="flex-center" style={{ gap: "10px" }}>
            <BrainCircuit size={24} />
            <span style={{ fontWeight: "bold", fontSize: "1.1rem" }}>Equilibrium AI</span>
          </div>
          <button onClick={() => setIsOpen(false)} style={{ color: "white" }}>
            <X size={24} />
          </button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem", background: "var(--background)" }}>
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              style={{ 
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                maxWidth: "85%"
              }}
            >
              <div 
                style={{ 
                  padding: "12px 16px",
                  borderRadius: "16px",
                  borderBottomRightRadius: msg.role === "user" ? "4px" : "16px",
                  borderBottomLeftRadius: msg.role === "assistant" ? "4px" : "16px",
                  background: msg.role === "user" ? "var(--primary)" : "var(--surface)",
                  color: msg.role === "user" ? "white" : "var(--text-primary)",
                  border: msg.role === "assistant" ? "1px solid var(--border)" : "none",
                  fontSize: "0.95rem",
                  lineHeight: 1.5
                }}
              >
                {msg.content}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "4px", textAlign: msg.role === "user" ? "right" : "left" }}>
                {msg.role === "user" ? "You" : "AI"}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} style={{ padding: "1rem", background: "var(--surface)", borderTop: "1px solid var(--border)", display: "flex", gap: "10px" }}>
          <input 
            type="text" 
            placeholder="Ask Equilibrium..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="input-field"
            style={{ marginBottom: 0, borderRadius: "24px" }}
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ borderRadius: "50%", width: "48px", height: "48px", padding: 0, flexShrink: 0 }}
            disabled={!input.trim()}
          >
            <Send size={20} style={{ marginLeft: "-2px" }} />
          </button>
        </form>
      </div>
    </>
  );
}

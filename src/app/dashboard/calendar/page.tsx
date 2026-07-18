"use client";

import { useState } from "react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays } from "date-fns";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus } from "lucide-react";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const jumpToToday = () => setCurrentDate(new Date());

  const renderHeader = () => {
    return (
      <div className="flex-between" style={{ marginBottom: "2rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <CalendarIcon size={28} color="var(--primary)" />
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>
            {format(currentDate, "MMMM yyyy")}
          </h1>
        </div>
        <div className="flex-center" style={{ gap: "10px" }}>
          <button className="btn btn-outline" onClick={jumpToToday}>Today</button>
          <div className="flex-center glass-panel" style={{ padding: "4px" }}>
            <button className="btn btn-ghost" style={{ padding: "8px" }} onClick={prevMonth}>
              <ChevronLeft size={20} />
            </button>
            <button className="btn btn-ghost" style={{ padding: "8px" }} onClick={nextMonth}>
              <ChevronRight size={20} />
            </button>
          </div>
          <button className="btn btn-primary"><Plus size={18} /> Add Event</button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentDate);

    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} style={{ padding: "10px", textAlign: "center", fontWeight: "bold", color: "var(--text-secondary)", textTransform: "uppercase", fontSize: "0.8rem", borderBottom: "1px solid var(--border)" }}>
          {format(addDays(startDate, i), "EEEE")}
        </div>
      );
    }

    return <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, "d");
        const cloneDay = day;
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isToday = isSameDay(day, new Date());
        
        // Mock events for visualization
        const hasEvent = isCurrentMonth && (day.getDate() === 12 || day.getDate() === 24);
        const hasDeadline = isCurrentMonth && (day.getDate() === 15);

        days.push(
          <div 
            key={day.toString()} 
            style={{ 
              minHeight: "120px", 
              padding: "10px", 
              borderBottom: "1px solid var(--border)", 
              borderRight: "1px solid var(--border)",
              background: isToday ? "rgba(79, 70, 229, 0.05)" : "transparent",
              opacity: isCurrentMonth ? 1 : 0.4,
              transition: "var(--transition)",
              cursor: "pointer"
            }}
            className="calendar-cell"
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface)"}
            onMouseLeave={(e) => e.currentTarget.style.background = isToday ? "rgba(79, 70, 229, 0.05)" : "transparent"}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span style={{ 
                display: "inline-flex", 
                alignItems: "center", 
                justifyContent: "center",
                width: "30px", height: "30px", 
                borderRadius: "50%",
                background: isToday ? "var(--primary)" : "transparent",
                color: isToday ? "white" : "inherit",
                fontWeight: isToday ? "bold" : "normal"
              }}>
                {formattedDate}
              </span>
            </div>

            {hasEvent && (
              <div style={{ marginTop: "10px", padding: "4px 8px", background: "rgba(16, 185, 129, 0.1)", color: "var(--accent)", borderRadius: "4px", fontSize: "0.75rem", fontWeight: "bold" }}>
                Team Meeting
              </div>
            )}
            
            {hasDeadline && (
              <div style={{ marginTop: "5px", padding: "4px 8px", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", borderRadius: "4px", fontSize: "0.75rem", fontWeight: "bold" }}>
                Project Due
              </div>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
          {days}
        </div>
      );
      days = [];
    }
    return <div>{rows}</div>;
  };

  return (
    <div className="animate-fade-in" style={{ padding: "1rem" }}>
      {renderHeader()}
      
      <div className="glass" style={{ overflow: "hidden" }}>
        {renderDays()}
        {renderCells()}
      </div>
    </div>
  );
}

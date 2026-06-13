import { useState } from "react";
import { StatusDot, Badge } from "./UI";

export default function MemorySorterTab({ functions }) {
  const [sortDir, setSortDir] = useState("desc");

  const sorted = [...functions].sort((a, b) =>
    sortDir === "desc" ? b.memory - a.memory : a.memory - b.memory
  );

  const maxMem = Math.max(...functions.map((f) => f.memory));

  const memColor = (mb) => {
    if (mb >= 1024) return { bar: "#ef4444", text: "#dc2626", bg: "#fef2f2" };
    if (mb >= 512) return { bar: "#f59e0b", text: "#b45309", bg: "#fffbeb" };
    return { bar: "#22c55e", text: "#15803d", bg: "#f0fdf4" };
  };

  const totalMem = functions.reduce((a, f) => a + f.memory, 0);

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Memory Usage Sorter
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Functions ranked by current memory allocation. Identify high consumers instantly.
        </p>
      </div>

      {/* Summary cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[
          ["Total Allocated", totalMem.toLocaleString() + " MB", "#6366f1"],
          ["Highest Usage", maxMem.toLocaleString() + " MB", "#ef4444"],
          ["Lowest Usage", Math.min(...functions.map((f) => f.memory)) + " MB", "#22c55e"],
        ].map(([label, val, color]) => (
          <div
            key={label}
            style={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: 10,
              padding: "14px 18px",
            }}
          >
            <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Sort toggle */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {["desc", "asc"].map((dir) => (
          <button
            key={dir}
            onClick={() => setSortDir(dir)}
            style={{
              background: sortDir === dir ? "#6366f1" : "#f1f5f9",
              color: sortDir === dir ? "#fff" : "#475569",
              border: "none",
              borderRadius: 6,
              padding: "7px 16px",
              fontSize: 12,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {dir === "desc" ? "↓ High → Low" : "↑ Low → High"}
          </button>
        ))}
      </div>

      {/* Ranked list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {sorted.map((fn, i) => {
          const pct = Math.round((fn.memory / maxMem) * 100);
          const c = memColor(fn.memory);
          return (
            <div
              key={fn.id}
              style={{
                background: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: 10,
                padding: "14px 18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 10,
                }}
              >
                {/* Rank badge */}
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: i === 0 ? "#fef9c3" : "#f8fafc",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 700,
                    color: i === 0 ? "#713f12" : "#64748b",
                    flexShrink: 0,
                  }}
                >
                  #{i + 1}
                </div>

                <StatusDot status={fn.status} />

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>{fn.name}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>
                    {fn.runtime} · {fn.provider} · {fn.region}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: c.text }}>
                    {fn.memory} <span style={{ fontSize: 13 }}>MB</span>
                  </div>
                  <Badge bg={c.bg} color={c.text}>
                    {pct}% of max
                  </Badge>
                </div>
              </div>

              {/* Bar */}
              <div
                style={{
                  height: 8,
                  background: "#f1f5f9",
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: pct + "%",
                    height: "100%",
                    background: c.bar,
                    borderRadius: 4,
                    transition: "width 0.6s ease",
                  }}
                />
              </div>

              {/* Stats */}
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  marginTop: 8,
                  fontSize: 12,
                  color: "#94a3b8",
                }}
              >
                <span>⏱ Timeout: {fn.timeout}s</span>
                <span>📞 Invocations: {fn.invocations.toLocaleString()}</span>
                <span>⚡ Avg: {fn.avgDuration}ms</span>
                <span>❌ Errors: {fn.errors}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

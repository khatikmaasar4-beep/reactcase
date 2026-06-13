import { useState } from "react";
import { StatusDot, Badge, Card } from "./UI";

export default function LoadBalancerTab({ functions, updateFunction, showToast }) {
  const [log, setLog] = useState([]);
  const [balancing, setBalancing] = useState(false);

  const coldFunctions = functions.filter((f) => f.status === "cold");
  const runningFunctions = functions.filter((f) => f.status === "running");

  const warmUp = () => {
    if (coldFunctions.length === 0) {
      showToast("All functions are already warm! 🎉");
      return;
    }
    setBalancing(true);
    const target = coldFunctions[Math.floor(Math.random() * coldFunctions.length)];
    setTimeout(() => {
      updateFunction(target.id, (old) => ({ ...old, status: "running" }));
      setLog((prev) => [
        {
          name: target.name,
          provider: target.provider,
          region: target.region,
          at: new Date().toLocaleTimeString(),
        },
        ...prev,
      ].slice(0, 20));
      showToast(`✅ Warm-up sent to ${target.name}`);
      setBalancing(false);
    }, 800);
  };

  const warmAll = () => {
    if (coldFunctions.length === 0) {
      showToast("All functions are already warm! 🎉");
      return;
    }
    coldFunctions.forEach((fn) => {
      updateFunction(fn.id, (old) => ({ ...old, status: "running" }));
    });
    setLog((prev) =>
      [
        ...coldFunctions.map((fn) => ({
          name: fn.name,
          provider: fn.provider,
          region: fn.region,
          at: new Date().toLocaleTimeString(),
        })),
        ...prev,
      ].slice(0, 20)
    );
    showToast(`✅ Warmed up ${coldFunctions.length} function(s)`);
  };

  const resetDemo = () => {
    ["fn-003", "fn-005"].forEach((id) => {
      updateFunction(id, (old) => ({ ...old, status: "cold" }));
    });
    showToast("Demo reset: 2 functions set to cold.");
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Server Balancer
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Routes warm-up requests to cold (idle) functions to keep them ready for incoming traffic.
        </p>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[
          ["Running (warm)", runningFunctions.length, "#22c55e", "#f0fdf4"],
          ["Cold (idle)", coldFunctions.length, "#f59e0b", "#fffbeb"],
          ["Total Functions", functions.length, "#6366f1", "#f5f3ff"],
        ].map(([label, val, color, bg]) => (
          <div
            key={label}
            style={{
              background: bg,
              border: "1px solid #e2e8f0",
              borderRadius: 10,
              padding: "14px 18px",
            }}
          >
            <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color }}>{val}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Status panel */}
        <Card>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: 0 }}>
              Function Status
            </h3>
            <button
              onClick={resetDemo}
              style={{
                background: "#f1f5f9",
                color: "#475569",
                border: "none",
                borderRadius: 6,
                padding: "5px 10px",
                fontSize: 11,
                cursor: "pointer",
              }}
            >
              Reset Demo
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {functions.map((fn) => (
              <div
                key={fn.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 12px",
                  background: fn.status === "cold" ? "#fffbeb" : "#f8fafc",
                  borderRadius: 8,
                  border: `1px solid ${fn.status === "cold" ? "#fde68a" : "#e2e8f0"}`,
                }}
              >
                <StatusDot status={fn.status} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#0f172a" }}>{fn.name}</div>
                  <div style={{ fontSize: 11, color: "#94a3b8" }}>
                    {fn.provider} · {fn.region}
                  </div>
                </div>
                <Badge
                  bg={fn.status === "running" ? "#dcfce7" : "#fef9c3"}
                  color={fn.status === "running" ? "#166534" : "#713f12"}
                >
                  {fn.status === "running" ? "🟢 warm" : "🟡 cold"}
                </Badge>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button
              onClick={warmUp}
              disabled={balancing || coldFunctions.length === 0}
              style={{
                flex: 1,
                background:
                  balancing || coldFunctions.length === 0 ? "#f1f5f9" : "#6366f1",
                color: balancing || coldFunctions.length === 0 ? "#94a3b8" : "#fff",
                border: "none",
                borderRadius: 8,
                padding: 11,
                fontSize: 13,
                fontWeight: 700,
                cursor: balancing || coldFunctions.length === 0 ? "default" : "pointer",
              }}
            >
              {balancing ? "Warming…" : "⚡ Warm One"}
            </button>
            <button
              onClick={warmAll}
              disabled={coldFunctions.length === 0}
              style={{
                flex: 1,
                background: coldFunctions.length === 0 ? "#f1f5f9" : "#0f172a",
                color: coldFunctions.length === 0 ? "#94a3b8" : "#fff",
                border: "none",
                borderRadius: 8,
                padding: 11,
                fontSize: 13,
                fontWeight: 700,
                cursor: coldFunctions.length === 0 ? "default" : "pointer",
              }}
            >
              🚀 Warm All
            </button>
          </div>
        </Card>

        {/* Activity Log */}
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: "0 0 14px" }}>
            Balancer Activity Log
          </h3>
          {log.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px 0",
                color: "#94a3b8",
                fontSize: 13,
                border: "2px dashed #e2e8f0",
                borderRadius: 8,
              }}
            >
              No activity yet.
              <br />
              Trigger a warm-up to see logs here.
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                maxHeight: 340,
                overflowY: "auto",
              }}
            >
              {log.map((entry, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 12px",
                    background: "#f0fdf4",
                    borderRadius: 8,
                    borderLeft: "3px solid #22c55e",
                  }}
                >
                  <span style={{ fontSize: 11, fontFamily: "monospace", color: "#15803d" }}>
                    {entry.at}
                  </span>
                  <span style={{ fontSize: 13, color: "#166534", flex: 1 }}>
                    <strong>{entry.name}</strong> warmed up
                  </span>
                  <span style={{ fontSize: 11, color: "#94a3b8" }}>
                    {entry.provider}
                  </span>
                </div>
              ))}
            </div>
          )}
          <div
            style={{
              marginTop: 14,
              padding: "10px 14px",
              background: "#fffbeb",
              borderRadius: 8,
              fontSize: 12,
              color: "#92400e",
            }}
          >
            ⚠️ Cold functions have startup latency (cold start). The balancer sends idle
            ping requests to keep them pre-initialized ("warm").
          </div>
        </Card>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Badge, StatusDot, providerColors } from "./UI";

export default function OverviewTab({ functions, onEditClick }) {
  const [expanded, setExpanded] = useState({});

  const toggle = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Program Settings List
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Nested view of every cloud function with its full server configuration.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {functions.map((fn) => (
          <div
            key={fn.id}
            style={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            {/* Row Header */}
            <div
              onClick={() => toggle(fn.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 18px",
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              <span style={{ fontSize: 13, color: "#94a3b8", width: 16 }}>
                {expanded[fn.id] ? "▾" : "▸"}
              </span>
              <StatusDot status={fn.status} />
              <span style={{ fontWeight: 700, fontSize: 14, color: "#0f172a", flex: 1 }}>
                {fn.name}
              </span>
              <Badge
                bg={
                  fn.provider === "AWS"
                    ? "#fff7ed"
                    : fn.provider === "GCP"
                    ? "#eff6ff"
                    : "#f0f9ff"
                }
                color={providerColors[fn.provider]}
              >
                {fn.provider}
              </Badge>
              <Badge bg="#f1f5f9" color="#475569">
                {fn.region}
              </Badge>
              <Badge bg="#f5f3ff" color="#7c3aed">
                {fn.runtime}
              </Badge>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEditClick(fn);
                }}
                style={{
                  background: "#6366f1",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  padding: "4px 12px",
                  fontSize: 12,
                  cursor: "pointer",
                  marginLeft: 4,
                }}
              >
                Edit Env
              </button>
            </div>

            {/* Expanded Details */}
            {expanded[fn.id] && (
              <div
                style={{
                  padding: "0 18px 16px 44px",
                  borderTop: "1px solid #f1f5f9",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                    gap: 10,
                    marginTop: 14,
                  }}
                >
                  {[
                    ["Memory", fn.memory + " MB"],
                    ["Timeout", fn.timeout + "s"],
                    ["Invocations", fn.invocations.toLocaleString()],
                    ["Avg Duration", fn.avgDuration + " ms"],
                    ["Errors", fn.errors],
                    ["Security ID", fn.securityId],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      style={{
                        background: "#f8fafc",
                        borderRadius: 6,
                        padding: "8px 12px",
                      }}
                    >
                      <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 2 }}>
                        {label}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>
                        {val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Env Variables */}
                <div style={{ marginTop: 14 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#475569",
                      marginBottom: 6,
                    }}
                  >
                    Environment Variables
                  </div>
                  <div
                    style={{
                      background: "#0f172a",
                      borderRadius: 6,
                      padding: "10px 14px",
                    }}
                  >
                    {Object.entries(fn.env).map(([k, v]) => (
                      <div
                        key={k}
                        style={{ fontFamily: "monospace", fontSize: 12, lineHeight: 1.8 }}
                      >
                        <span style={{ color: "#818cf8" }}>{k}</span>
                        <span style={{ color: "#94a3b8" }}>=</span>
                        <span style={{ color: "#34d399" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connections */}
                {fn.connections.length > 0 && (
                  <div style={{ marginTop: 12 }}>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#475569",
                        marginBottom: 6,
                      }}
                    >
                      Connects To
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {fn.connections.map((c) => (
                        <Badge key={c} bg="#f0fdf4" color="#166534">
                          → {c}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

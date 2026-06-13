import { useState } from "react";
import { Badge, StatusDot, providerColors } from "./UI";

const PROVIDER_BG = { AWS: "#fff7ed", GCP: "#eff6ff", Azure: "#f0f9ff" };

export default function ServerMapTab({ functions }) {
  const [highlighted, setHighlighted] = useState(null);

  // Group by provider + region
  const nodes = {};
  functions.forEach((fn) => {
    const key = `${fn.provider}::${fn.region}`;
    if (!nodes[key]) nodes[key] = { provider: fn.provider, region: fn.region, fns: [] };
    nodes[key].fns.push(fn);
  });

  // All connection edges
  const edges = [];
  functions.forEach((fn) => {
    fn.connections.forEach((target) => {
      const targetFn = functions.find((f) => f.name === target);
      edges.push({ from: fn, to: targetFn || { name: target, provider: "?" } });
    });
  });

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Server Map Hub
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Virtual servers grouped by cloud provider and region, with cross-cloud connections.
        </p>
      </div>

      {/* Server nodes grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        {Object.entries(nodes).map(([key, node]) => (
          <div
            key={key}
            style={{
              background: PROVIDER_BG[node.provider] || "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: 10,
              padding: 16,
            }}
          >
            {/* Provider header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 12,
                paddingBottom: 10,
                borderBottom: "1px solid #e2e8f0",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: providerColors[node.provider] || "#94a3b8",
                }}
              />
              <span style={{ fontWeight: 700, fontSize: 13, color: providerColors[node.provider] }}>
                {node.provider}
              </span>
              <span style={{ fontSize: 12, color: "#94a3b8" }}>· {node.region}</span>
            </div>

            {/* Functions in this node */}
            {node.fns.map((fn) => (
              <div
                key={fn.id}
                onMouseEnter={() => setHighlighted(fn.id)}
                onMouseLeave={() => setHighlighted(null)}
                style={{
                  background: "#fff",
                  border: `1.5px solid ${highlighted === fn.id ? "#6366f1" : "#e2e8f0"}`,
                  borderRadius: 8,
                  padding: "10px 12px",
                  marginBottom: 8,
                  cursor: "default",
                  transition: "border-color 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <StatusDot status={fn.status} />
                  <span style={{ fontWeight: 700, fontSize: 13, color: "#0f172a" }}>{fn.name}</span>
                </div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>
                  {fn.runtime} · {fn.memory}MB
                </div>
                {fn.connections.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                    {fn.connections.map((c) => (
                      <Badge key={c} bg="#f5f3ff" color="#7c3aed">
                        → {c}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Edge table */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e2e8f0",
          borderRadius: 10,
          padding: 18,
        }}
      >
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: "0 0 14px" }}>
          Connection Edges ({edges.length})
        </h3>
        {edges.length === 0 ? (
          <p style={{ color: "#94a3b8", fontSize: 13 }}>No connections defined.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {edges.map((edge, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  background: "#f8fafc",
                  borderRadius: 8,
                  fontSize: 13,
                  flexWrap: "wrap",
                }}
              >
                <Badge bg="#eff6ff" color="#1d4ed8">{edge.from.name}</Badge>
                <span style={{ color: "#94a3b8" }}>──▶</span>
                <Badge bg="#f0fdf4" color="#166534">{edge.to.name}</Badge>
                <span style={{ fontSize: 11, color: "#94a3b8", marginLeft: "auto" }}>
                  {edge.from.provider} ({edge.from.region}) → {edge.to.provider || "?"} ({edge.to.region || "?"})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

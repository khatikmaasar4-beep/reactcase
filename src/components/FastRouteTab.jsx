import { useState } from "react";
import { Badge, Card } from "./UI";

function latencyBetween(r1, r2) {
  if (r1 === r2) return 5;
  const continent = (r) => r.split("-")[0];
  const sameContinent = continent(r1) === continent(r2);
  const base = sameContinent ? 20 : 85;
  const seed = (r1 + r2).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return base + (seed % (sameContinent ? 15 : 40));
}

function crossProviderPenalty(p1, p2) {
  return p1 !== p2 ? 12 : 0;
}

export default function FastRouteTab({ functions }) {
  const [from, setFrom] = useState(functions[0]?.name || "");
  const [to, setTo] = useState(functions[1]?.name || "");
  const [result, setResult] = useState(null);

  const findRoute = () => {
    const fnFrom = functions.find((f) => f.name === from);
    const fnTo = functions.find((f) => f.name === to);

    if (!fnFrom || !fnTo) return;
    if (from === to) {
      setResult({ error: "Source and destination must be different." });
      return;
    }

    const directLatency =
      latencyBetween(fnFrom.region, fnTo.region) +
      crossProviderPenalty(fnFrom.provider, fnTo.provider);

    // Try all relay hops
    const relays = functions.filter((f) => f.name !== from && f.name !== to);
    let bestRelay = null;
    for (const relay of relays) {
      const total =
        latencyBetween(fnFrom.region, relay.region) +
        crossProviderPenalty(fnFrom.provider, relay.provider) +
        latencyBetween(relay.region, fnTo.region) +
        crossProviderPenalty(relay.provider, fnTo.provider);
      if (!bestRelay || total < bestRelay.total) {
        bestRelay = { fn: relay, total };
      }
    }

    setResult({
      direct: { path: [from, to], latency: directLatency, label: "Direct" },
      relay: bestRelay
        ? {
            path: [from, bestRelay.fn.name, to],
            latency: bestRelay.total,
            label: `Via ${bestRelay.fn.name}`,
          }
        : null,
      best: bestRelay && bestRelay.total < directLatency ? "relay" : "direct",
    });
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Fastest Connection Route
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Find the quickest network path for data to travel between two functions.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Selector */}
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: "0 0 16px" }}>
            Select Endpoints
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <label
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  display: "block",
                  marginBottom: 6,
                }}
              >
                From
              </label>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 13,
                  background: "#fff",
                }}
              >
                {functions.map((f) => (
                  <option key={f.id} value={f.name}>
                    {f.name} ({f.provider} · {f.region})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ textAlign: "center", fontSize: 20, color: "#94a3b8" }}>↓</div>

            <div>
              <label
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  display: "block",
                  marginBottom: 6,
                }}
              >
                To
              </label>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 13,
                  background: "#fff",
                }}
              >
                {functions.map((f) => (
                  <option key={f.id} value={f.name}>
                    {f.name} ({f.provider} · {f.region})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={findRoute}
            style={{
              marginTop: 16,
              width: "100%",
              background: "#6366f1",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: 11,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            ⚡ Find Fastest Route
          </button>

          {result?.error && (
            <div
              style={{
                marginTop: 12,
                padding: 10,
                background: "#fef2f2",
                border: "1px solid #fca5a5",
                borderRadius: 6,
                color: "#dc2626",
                fontSize: 13,
              }}
            >
              {result.error}
            </div>
          )}
        </Card>

        {/* Results */}
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: "0 0 16px" }}>
            Route Analysis
          </h3>
          {!result || result.error ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px 0",
                color: "#94a3b8",
                fontSize: 14,
              }}
            >
              Select two functions and run the analysis.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { key: "direct", data: result.direct },
                result.relay ? { key: "relay", data: result.relay } : null,
              ]
                .filter(Boolean)
                .map(({ key, data }) => {
                  const isBest = result.best === key;
                  return (
                    <div
                      key={key}
                      style={{
                        padding: 16,
                        borderRadius: 10,
                        background: isBest ? "#f5f3ff" : "#f8fafc",
                        border: `1.5px solid ${isBest ? "#a78bfa" : "#e2e8f0"}`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 10,
                        }}
                      >
                        <div>
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 700,
                              color: isBest ? "#6d28d9" : "#475569",
                            }}
                          >
                            {data.label}
                          </span>
                          {isBest && (
                            <Badge bg="#ede9fe" color="#6d28d9">
                              ⚡ Recommended
                            </Badge>
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: 24,
                            fontWeight: 700,
                            color: isBest ? "#6366f1" : "#64748b",
                          }}
                        >
                          ~{data.latency} ms
                        </span>
                      </div>

                      {/* Path visualization */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          flexWrap: "wrap",
                        }}
                      >
                        {data.path.map((node, i) => (
                          <span
                            key={i}
                            style={{ display: "flex", alignItems: "center", gap: 6 }}
                          >
                            <Badge bg="#fff" color="#0f172a">
                              {node}
                            </Badge>
                            {i < data.path.length - 1 && (
                              <span style={{ color: "#94a3b8", fontSize: 14 }}>→</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}

              <div
                style={{
                  padding: "10px 14px",
                  background: "#fffbeb",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "#92400e",
                }}
              >
                💡 Cross-provider hops add ~12ms penalty. Same-region calls are ≤5ms.
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

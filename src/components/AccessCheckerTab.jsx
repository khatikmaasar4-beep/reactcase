import { useState } from "react";
import { Card } from "./UI";

export default function AccessCheckerTab({ functions, approvedRouters }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  const verify = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setScanning(true);
    setResult(null);

    setTimeout(() => {
      const approved = approvedRouters.includes(trimmed);
      const matchedFn = functions.find((f) => f.securityId === trimmed);
      setResult({ approved, matchedFn, id: trimmed });
      setScanning(false);
    }, 500);
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Access Checker
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Instantly verify a security ID against the active approved router list.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Checker */}
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: "0 0 14px" }}>
            Verify Security ID
          </h3>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && verify()}
              placeholder="e.g. sg-0a1b2c3d"
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #e2e8f0",
                fontSize: 13,
                fontFamily: "monospace",
              }}
            />
            <button
              onClick={verify}
              style={{
                background: "#6366f1",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "10px 20px",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                minWidth: 90,
              }}
            >
              {scanning ? "Checking…" : "Verify"}
            </button>
          </div>

          {scanning && (
            <div
              style={{
                marginTop: 14,
                padding: 14,
                borderRadius: 8,
                background: "#eff6ff",
                fontSize: 13,
                color: "#1d4ed8",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              🔍 Scanning approved router list…
            </div>
          )}

          {result && !scanning && (
            <div
              style={{
                marginTop: 14,
                padding: 16,
                borderRadius: 8,
                background: result.approved ? "#f0fdf4" : "#fef2f2",
                border: `1.5px solid ${result.approved ? "#86efac" : "#fca5a5"}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 32 }}>{result.approved ? "✅" : "🚫"}</span>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 16,
                      color: result.approved ? "#166534" : "#991b1b",
                    }}
                  >
                    {result.approved ? "Access Approved" : "Access Denied"}
                  </div>
                  <code
                    style={{
                      fontSize: 12,
                      color: result.approved ? "#166534" : "#991b1b",
                      opacity: 0.8,
                    }}
                  >
                    {result.id}
                  </code>
                </div>
              </div>

              {result.matchedFn && (
                <div
                  style={{
                    marginTop: 12,
                    paddingTop: 12,
                    borderTop: `1px solid ${result.approved ? "#86efac" : "#fca5a5"}`,
                    fontSize: 13,
                  }}
                >
                  <div style={{ color: "#475569" }}>
                    Matched function:{" "}
                    <strong style={{ color: "#0f172a" }}>{result.matchedFn.name}</strong>
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 2 }}>
                    {result.matchedFn.provider} · {result.matchedFn.region} ·{" "}
                    {result.matchedFn.runtime}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quick-fill buttons */}
          <div style={{ marginTop: 16 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#94a3b8",
                marginBottom: 8,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Quick fill — approved IDs
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {approvedRouters.map((r) => (
                <button
                  key={r}
                  onClick={() => setInput(r)}
                  style={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: 4,
                    padding: "3px 8px",
                    cursor: "pointer",
                    color: "#475569",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Approved list */}
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: "0 0 14px" }}>
            Approved Router List ({approvedRouters.length})
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {functions.map((fn) => (
              <div
                key={fn.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 14px",
                  background: "#f8fafc",
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#0f172a" }}>{fn.name}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>
                    {fn.provider} · {fn.region}
                  </div>
                </div>
                <code
                  style={{
                    fontFamily: "monospace",
                    fontSize: 12,
                    background: "#ede9fe",
                    color: "#6d28d9",
                    padding: "3px 8px",
                    borderRadius: 4,
                  }}
                >
                  {fn.securityId}
                </code>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

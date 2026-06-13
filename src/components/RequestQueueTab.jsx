import { useState } from "react";
import { FnSelector, Badge, Card } from "./UI";

let reqCounter = 1;
const REQ_TYPES = ["invoke", "warmup", "health-check", "batch", "stream"];

function makeRequest() {
  return {
    id: `req-${String(reqCounter++).padStart(4, "0")}`,
    type: REQ_TYPES[Math.floor(Math.random() * REQ_TYPES.length)],
    arrivedAt: new Date().toLocaleTimeString(),
    priority: "normal",
  };
}

export default function RequestQueueTab({ functions, updateFunction, showToast }) {
  const [activeId, setActiveId] = useState(functions[0]?.id);

  const fn = functions.find((f) => f.id === activeId);

  const enqueue = () => {
    const req = makeRequest();
    updateFunction(activeId, (old) => ({
      ...old,
      requestQueue: [...old.requestQueue, req],
    }));
  };

  const processNext = () => {
    updateFunction(activeId, (old) => {
      if (old.requestQueue.length === 0) return old;
      const [next, ...rest] = old.requestQueue;
      showToast(`✅ Processed: ${next.id} (${next.type})`);
      return { ...old, requestQueue: rest };
    });
  };

  const clearQueue = () => {
    updateFunction(activeId, (old) => ({ ...old, requestQueue: [] }));
    showToast("Queue cleared.");
  };

  if (!fn) return null;

  const typeColor = {
    invoke: { bg: "#eff6ff", color: "#1d4ed8" },
    warmup: { bg: "#fef9c3", color: "#713f12" },
    "health-check": { bg: "#f0fdf4", color: "#166534" },
    batch: { bg: "#fdf4ff", color: "#7e22ce" },
    stream: { bg: "#fff1f2", color: "#be123c" },
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Request Queue
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Incoming requests line up in FIFO order and run exactly as they arrive.
        </p>
      </div>

      <FnSelector functions={functions} activeId={activeId} onSelect={setActiveId} />

      <Card>
        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <div>
            <span style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>{fn.name}</span>
            <span
              style={{
                marginLeft: 10,
                fontSize: 13,
                color: "#64748b",
                background: "#f1f5f9",
                padding: "2px 8px",
                borderRadius: 20,
              }}
            >
              {fn.requestQueue.length} in queue
            </span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={enqueue}
              style={{
                background: "#ede9fe",
                color: "#6d28d9",
                border: "none",
                borderRadius: 6,
                padding: "8px 14px",
                fontSize: 12,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              + Add Request
            </button>
            <button
              onClick={processNext}
              disabled={fn.requestQueue.length === 0}
              style={{
                background: fn.requestQueue.length === 0 ? "#f1f5f9" : "#dcfce7",
                color: fn.requestQueue.length === 0 ? "#94a3b8" : "#166534",
                border: "none",
                borderRadius: 6,
                padding: "8px 14px",
                fontSize: 12,
                cursor: fn.requestQueue.length === 0 ? "default" : "pointer",
                fontWeight: 600,
              }}
            >
              ▶ Process Next
            </button>
            <button
              onClick={clearQueue}
              style={{
                background: "#fee2e2",
                color: "#dc2626",
                border: "none",
                borderRadius: 6,
                padding: "8px 14px",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Queue Table */}
        {fn.requestQueue.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "48px 0",
              color: "#94a3b8",
              fontSize: 14,
              border: "2px dashed #e2e8f0",
              borderRadius: 8,
            }}
          >
            Queue is empty.
            <br />
            <span style={{ fontSize: 12 }}>Click "Add Request" to enqueue incoming requests.</span>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "48px 1fr 130px 100px 100px",
                padding: "8px 14px",
                background: "#f8fafc",
                borderRadius: "8px 8px 0 0",
                fontSize: 11,
                fontWeight: 700,
                color: "#94a3b8",
                textTransform: "uppercase",
                letterSpacing: 0.5,
                border: "1px solid #e2e8f0",
                borderBottom: "none",
              }}
            >
              <span>#</span>
              <span>Request ID</span>
              <span>Type</span>
              <span>Arrived</span>
              <span>Status</span>
            </div>
            <div
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "0 0 8px 8px",
                overflow: "hidden",
              }}
            >
              {fn.requestQueue.map((req, i) => (
                <div
                  key={req.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "48px 1fr 130px 100px 100px",
                    padding: "11px 14px",
                    background: i === 0 ? "#fefce8" : i % 2 === 0 ? "#fff" : "#fafafa",
                    borderTop: i > 0 ? "1px solid #f1f5f9" : "none",
                    alignItems: "center",
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: "#94a3b8", fontWeight: 700 }}>{i + 1}</span>
                  <span style={{ fontFamily: "monospace", fontWeight: 700, color: "#6366f1" }}>
                    {req.id}
                  </span>
                  <span>
                    <Badge
                      bg={typeColor[req.type]?.bg || "#f1f5f9"}
                      color={typeColor[req.type]?.color || "#475569"}
                    >
                      {req.type}
                    </Badge>
                  </span>
                  <span style={{ color: "#64748b", fontSize: 12 }}>{req.arrivedAt}</span>
                  <span>
                    <Badge bg={i === 0 ? "#fef9c3" : "#f1f5f9"} color={i === 0 ? "#713f12" : "#64748b"}>
                      {i === 0 ? "⚡ Next" : "queued"}
                    </Badge>
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 10,
                padding: "8px 12px",
                background: "#fffbeb",
                borderRadius: 6,
                fontSize: 12,
                color: "#92400e",
              }}
            >
              ⚡ FIFO mode — requests execute in the exact order they arrived.
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

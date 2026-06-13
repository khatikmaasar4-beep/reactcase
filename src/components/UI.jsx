export const providerColors = {
  AWS: "#FF9900",
  GCP: "#4285F4",
  Azure: "#0089D6",
};

export const statusColors = {
  running: "#22c55e",
  cold: "#f59e0b",
  error: "#ef4444",
};

export function Badge({ children, color, bg }) {
  return (
    <span
      style={{
        background: bg || "#f1f5f9",
        color: color || "#475569",
        fontSize: 11,
        fontWeight: 500,
        padding: "2px 8px",
        borderRadius: 4,
        display: "inline-block",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

export function StatusDot({ status }) {
  return (
    <span
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: statusColors[status] || "#94a3b8",
        display: "inline-block",
        flexShrink: 0,
      }}
    />
  );
}

export function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: 10,
        padding: "18px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>{children}</h2>
      {sub && <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>{sub}</p>}
    </div>
  );
}

export function FnSelector({ functions, activeId, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
      {functions.map((f) => (
        <button
          key={f.id}
          onClick={() => onSelect(f.id)}
          style={{
            background: f.id === activeId ? "#6366f1" : "#f1f5f9",
            color: f.id === activeId ? "#fff" : "#475569",
            border: "none",
            borderRadius: 6,
            padding: "6px 12px",
            fontSize: 12,
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          {f.name}
        </button>
      ))}
    </div>
  );
}

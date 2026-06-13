import { useState, useEffect } from "react";
import { FnSelector, Card } from "./UI";

export default function EnvSettingsTab({ functions, selectedFnId, updateFunction, showToast }) {
  const [activeId, setActiveId] = useState(selectedFnId || functions[0]?.id);
  const [editEnv, setEditEnv] = useState({});
  const [newKey, setNewKey] = useState("");
  const [newVal, setNewVal] = useState("");

  const fn = functions.find((f) => f.id === activeId);

  useEffect(() => {
    if (selectedFnId) setActiveId(selectedFnId);
  }, [selectedFnId]);

  useEffect(() => {
    if (fn) setEditEnv({ ...fn.env });
  }, [activeId]);

  const saveChanges = () => {
    updateFunction(activeId, (old) => ({
      ...old,
      envHistory: [
        { env: { ...old.env }, savedAt: new Date().toLocaleTimeString() },
        ...old.envHistory,
      ].slice(0, 10),
      env: { ...editEnv },
    }));
    showToast("Environment saved. Previous version recorded in history.");
  };

  const restore = (historicEnv) => {
    setEditEnv({ ...historicEnv });
    showToast("Version restored into editor. Click Save to apply.");
  };

  const addVar = () => {
    if (!newKey.trim()) return;
    setEditEnv((prev) => ({ ...prev, [newKey.trim()]: newVal }));
    setNewKey("");
    setNewVal("");
  };

  const removeVar = (key) => {
    setEditEnv((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const updateVal = (key, val) => {
    setEditEnv((prev) => ({ ...prev, [key]: val }));
  };

  if (!fn) return null;

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>
          Environment Undo
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
          Edit a function's environment and safely restore any previous version.
        </p>
      </div>

      <FnSelector functions={functions} activeId={activeId} onSelect={setActiveId} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Editor */}
        <Card>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", margin: "0 0 14px" }}>
            Editing: <span style={{ color: "#6366f1" }}>{fn.name}</span>
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.entries(editEnv).map(([k, v]) => (
              <div key={k} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  value={k}
                  readOnly
                  style={{
                    flex: 1,
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid #e2e8f0",
                    fontSize: 12,
                    fontFamily: "monospace",
                    background: "#f8fafc",
                    color: "#6366f1",
                  }}
                />
                <span style={{ color: "#94a3b8", fontSize: 14 }}>=</span>
                <input
                  value={v}
                  onChange={(e) => updateVal(k, e.target.value)}
                  style={{
                    flex: 2,
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid #e2e8f0",
                    fontSize: 12,
                    fontFamily: "monospace",
                    color: "#0f172a",
                  }}
                />
                <button
                  onClick={() => removeVar(k)}
                  style={{
                    background: "#fee2e2",
                    color: "#dc2626",
                    border: "none",
                    borderRadius: 6,
                    padding: "6px 10px",
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Add new var */}
          <div
            style={{
              display: "flex",
              gap: 8,
              marginTop: 12,
              paddingTop: 12,
              borderTop: "1px dashed #e2e8f0",
            }}
          >
            <input
              placeholder="NEW_KEY"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addVar()}
              style={{
                flex: 1,
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid #e2e8f0",
                fontSize: 12,
                fontFamily: "monospace",
              }}
            />
            <input
              placeholder="value"
              value={newVal}
              onChange={(e) => setNewVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addVar()}
              style={{
                flex: 2,
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid #e2e8f0",
                fontSize: 12,
              }}
            />
            <button
              onClick={addVar}
              style={{
                background: "#f0fdf4",
                color: "#166534",
                border: "1px solid #bbf7d0",
                borderRadius: 6,
                padding: "6px 12px",
                fontSize: 12,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              + Add
            </button>
          </div>

          <button
            onClick={saveChanges}
            style={{
              marginTop: 16,
              width: "100%",
              background: "#6366f1",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "11px",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            💾 Save Changes
          </button>
        </Card>

        {/* History */}
        <Card>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", margin: "0 0 14px" }}>
            Version History
          </h3>
          {fn.envHistory.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                color: "#94a3b8",
                fontSize: 13,
                padding: "40px 0",
              }}
            >
              No versions yet.
              <br />
              Save changes to record a version.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 420, overflowY: "auto" }}>
              {fn.envHistory.map((h, i) => (
                <div
                  key={i}
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: 8,
                    padding: "10px 14px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>
                      v{fn.envHistory.length - i} &nbsp;·&nbsp; {h.savedAt}
                    </span>
                    <button
                      onClick={() => restore(h.env)}
                      style={{
                        background: "#ede9fe",
                        color: "#6d28d9",
                        border: "none",
                        borderRadius: 6,
                        padding: "4px 10px",
                        fontSize: 11,
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      ↩ Restore
                    </button>
                  </div>
                  <div
                    style={{
                      background: "#0f172a",
                      borderRadius: 5,
                      padding: "8px 10px",
                    }}
                  >
                    {Object.entries(h.env).map(([k, v]) => (
                      <div
                        key={k}
                        style={{ fontFamily: "monospace", fontSize: 11, lineHeight: 1.8 }}
                      >
                        <span style={{ color: "#818cf8" }}>{k}</span>
                        <span style={{ color: "#64748b" }}>=</span>
                        <span style={{ color: "#34d399" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

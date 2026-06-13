import { useState } from "react";
import { initialFunctions, approvedRouters } from "./data/functions";
import OverviewTab from "./components/OverviewTab";
import EnvSettingsTab from "./components/EnvSettingsTab";
import RequestQueueTab from "./components/RequestQueueTab";
import AccessCheckerTab from "./components/AccessCheckerTab";
import MemorySorterTab from "./components/MemorySorterTab";
import ServerMapTab from "./components/ServerMapTab";
import FastRouteTab from "./components/FastRouteTab";
import LoadBalancerTab from "./components/LoadBalancerTab";

const TABS = [
  { id: "overview",        label: "Overview",         icon: "⊞" },
  { id: "env",             label: "Env Settings",     icon: "⚙" },
  { id: "queue",           label: "Request Queue",    icon: "≡" },
  { id: "access",          label: "Access Checker",   icon: "🔒" },
  { id: "memory",          label: "Memory Sorter",    icon: "📊" },
  { id: "servermap",       label: "Server Map",       icon: "🗺" },
  { id: "fastroute",       label: "Fast Route",       icon: "⚡" },
  { id: "loadbalancer",    label: "Load Balancer",    icon: "⚖" },
];

export default function App() {
  const [functions, setFunctions] = useState(
    initialFunctions.map((fn) => ({ ...fn, envHistory: [], requestQueue: [] }))
  );
  const [activeTab, setActiveTab] = useState("overview");
  const [editFnId, setEditFnId] = useState(null);
  const [toast, setToast] = useState(null);

  const updateFunction = (id, updater) => {
    setFunctions((prev) => prev.map((fn) => (fn.id === id ? updater(fn) : fn)));
  };

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleEditClick = (fn) => {
    setEditFnId(fn.id);
    setActiveTab("env");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc" }}>
      {/* ── Header ── */}
      <header
        style={{
          background: "#0f172a",
          color: "#fff",
          height: 56,
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          gap: 16,
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 30,
              background: "#6366f1",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            ⚡
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: -0.5 }}>
            CloudFlow Metrics
          </span>
          <span
            style={{
              fontSize: 11,
              background: "#1e293b",
              color: "#818cf8",
              padding: "2px 8px",
              borderRadius: 4,
              fontWeight: 600,
            }}
          >
            ITM Skills University · Q.67
          </span>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <span
            style={{
              background: "#14532d",
              color: "#86efac",
              fontSize: 12,
              padding: "4px 10px",
              borderRadius: 20,
              fontWeight: 600,
            }}
          >
            ● {functions.filter((f) => f.status === "running").length} running
          </span>
          <span
            style={{
              background: "#713f12",
              color: "#fcd34d",
              fontSize: 12,
              padding: "4px 10px",
              borderRadius: 20,
              fontWeight: 600,
            }}
          >
            ● {functions.filter((f) => f.status === "cold").length} cold
          </span>
        </div>
      </header>

      {/* ── Nav Tabs ── */}
      <nav
        style={{
          background: "#fff",
          borderBottom: "1px solid #e2e8f0",
          padding: "0 24px",
          display: "flex",
          gap: 0,
          overflowX: "auto",
          position: "sticky",
          top: 56,
          zIndex: 99,
        }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: "none",
              border: "none",
              borderBottom: `2px solid ${activeTab === tab.id ? "#6366f1" : "transparent"}`,
              padding: "14px 16px 12px",
              fontSize: 13,
              fontWeight: activeTab === tab.id ? 700 : 500,
              color: activeTab === tab.id ? "#6366f1" : "#64748b",
              cursor: "pointer",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "color 0.15s",
            }}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      {/* ── Page Content ── */}
      <main style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>
        {activeTab === "overview" && (
          <OverviewTab functions={functions} onEditClick={handleEditClick} />
        )}
        {activeTab === "env" && (
          <EnvSettingsTab
            functions={functions}
            selectedFnId={editFnId}
            updateFunction={updateFunction}
            showToast={showToast}
          />
        )}
        {activeTab === "queue" && (
          <RequestQueueTab
            functions={functions}
            updateFunction={updateFunction}
            showToast={showToast}
          />
        )}
        {activeTab === "access" && (
          <AccessCheckerTab functions={functions} approvedRouters={approvedRouters} />
        )}
        {activeTab === "memory" && <MemorySorterTab functions={functions} />}
        {activeTab === "servermap" && <ServerMapTab functions={functions} />}
        {activeTab === "fastroute" && <FastRouteTab functions={functions} />}
        {activeTab === "loadbalancer" && (
          <LoadBalancerTab
            functions={functions}
            updateFunction={updateFunction}
            showToast={showToast}
          />
        )}
      </main>

      {/* ── Toast Notification ── */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 28,
            right: 28,
            background: toast.type === "success" ? "#14532d" : "#7f1d1d",
            color: "#fff",
            padding: "12px 20px",
            borderRadius: 10,
            fontSize: 13,
            fontWeight: 600,
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            zIndex: 1000,
            maxWidth: 340,
            animation: "fadeIn 0.2s ease",
          }}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}

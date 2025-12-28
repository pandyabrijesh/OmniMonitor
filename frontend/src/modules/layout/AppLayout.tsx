import React, { useState } from "react";
import { ElectronicMediaDashboard } from "../electronic-media/Dashboard";
import { OverviewDashboard } from "../dashboard/Overview";

type ModuleKey = "electronic" | "enewspaper" | "social";

type ModuleMenuItem = {
  key: string;
  label: string;
};

const moduleMenus: Record<ModuleKey, ModuleMenuItem[]> = {
  electronic: [
    { key: "dashboard", label: "Dashboard" },
    { key: "channel-config", label: "Channel Config" },
    { key: "live-monitor", label: "Live Monitor" },
    { key: "incidents", label: "Incidents" },
    { key: "reports", label: "Reports" }
  ],
  enewspaper: [
    { key: "dashboard", label: "Dashboard" },
    { key: "keywords", label: "Keywords" },
    { key: "upload", label: "Upload PDF" },
    { key: "collections", label: "Collections" },
    { key: "reports", label: "Reports" }
  ],
  social: [
    { key: "dashboard", label: "Dashboard" },
    { key: "sources", label: "Sources Config" },
    { key: "live-feed", label: "Live Feed" },
    { key: "incidents", label: "Incidents" },
    { key: "reports", label: "Reports" }
  ]
};

export const AppLayout: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleKey>("electronic");
  const [activeMenu, setActiveMenu] = useState<string>("dashboard");

  const menuItems = moduleMenus[activeModule];

  const moduleDisplayName =
    activeModule === "electronic"
      ? "Electronic Media"
      : activeModule === "enewspaper"
      ? "E-Newspaper"
      : "Social Media";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">O</div>
        <div className="sidebar-main-nav">
          <button
            className={
              "icon-button" + (activeModule === "electronic" ? " active" : "")
            }
            onClick={() => {
              setActiveModule("electronic");
              setActiveMenu("dashboard");
            }}
            title="Electronic Media"
          >
            📺
          </button>
          <button
            className={
              "icon-button" + (activeModule === "enewspaper" ? " active" : "")
            }
            onClick={() => {
              setActiveModule("enewspaper");
              setActiveMenu("dashboard");
            }}
            title="E-Newspaper"
          >
            📰
          </button>
          <button
            className={
              "icon-button" + (activeModule === "social" ? " active" : "")
            }
            onClick={() => {
              setActiveModule("social");
              setActiveMenu("dashboard");
            }}
            title="Social Media"
          >
            🌐
          </button>
        </div>
        <div className="sidebar-footer">
          <button className="icon-button" title="Settings">
            ⚙️
          </button>
        </div>
      </aside>

      <aside className="module-sidebar">
        <div>
          <div className="module-title">Module</div>
          <div className="module-name">{moduleDisplayName}</div>
          <div className="module-version">OmniMonitor Suite v0.1</div>
        </div>

        <div>
          <div className="module-menu-label">
            {moduleDisplayName.toUpperCase()}
          </div>
          <div className="module-menu">
            {menuItems.map((item) => (
              <button
                key={item.key}
                className={item.key === activeMenu ? "active" : ""}
                onClick={() => setActiveMenu(item.key)}
              >
                <span className="icon">•</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-avatar">JD</div>
          <div className="profile-meta">
            <span className="name">John Doe</span>
            <span className="role">Super Admin</span>
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <input
            className="search-input"
            placeholder="Global search across all modules..."
          />
          <div className="topbar-right">
            <span className="badge-pill">OmniMonitor AI</span>
          </div>
        </header>

        <main className="content">
          {activeModule === "electronic" && activeMenu === "dashboard" && (
            <ElectronicMediaDashboard />
          )}

          {activeModule !== "electronic" && activeMenu === "dashboard" && (
            <OverviewDashboard moduleName={moduleDisplayName} />
          )}

          {activeMenu !== "dashboard" && (
            <PlaceholderPage
              title={`${moduleDisplayName} – ${
                menuItems.find((m) => m.key === activeMenu)?.label ?? ""
              }`}
            />
          )}
        </main>
      </div>
    </div>
  );
};

const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="card">
      <div className="page-header">
        <div className="page-title-row">
          <h1 className="page-title">{title}</h1>
        </div>
        <p className="page-subtitle">
          Placeholder view – wire up this screen to backend data and charts for
          the full experience.
        </p>
      </div>
    </div>
  );
};

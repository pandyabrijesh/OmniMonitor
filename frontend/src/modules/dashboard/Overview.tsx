import React from "react";

export const OverviewDashboard: React.FC<{ moduleName: string }> = ({
  moduleName
}) => {
  return (
    <div className="card">
      <div className="page-header">
        <div className="page-title-row">
          <h1 className="page-title">{moduleName} Dashboard</h1>
        </div>
        <p className="page-subtitle">
          High-level overview for {moduleName}. Replace this with charts and
          metrics powered by the backend.
        </p>
      </div>
    </div>
  );
};

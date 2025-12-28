import React from "react";

export const ElectronicMediaDashboard: React.FC = () => {
  return (
    <>
      <div className="page-header">
        <div className="page-title-row">
          <h1 className="page-title">Executive Overview</h1>
        </div>
        <p className="page-subtitle">
          Real-time cross-channel media intelligence for electronic media.
        </p>
      </div>

      <section className="kpi-grid">
        <div className="card">
          <div className="card-title">Total Mentions</div>
          <div className="card-metric-row">
            <div className="card-metric">124.5K</div>
            <div className="card-badge-up">+12% ▲</div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Social Reach</div>
          <div className="card-metric-row">
            <div className="card-metric">4.2M</div>
            <div className="card-badge-up">+8.5% ▲</div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Critical Alerts</div>
          <div className="card-metric-row">
            <div className="card-metric">14</div>
            <div className="card-badge-down">-5% ▼</div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Total Articles</div>
          <div className="card-metric-row">
            <div className="card-metric">856</div>
            <div className="card-badge-up">+2.1% ▲</div>
          </div>
        </div>
      </section>

      <section className="grid-2">
        <div className="fake-chart">
          <div className="fake-chart-header">
            <div>
              <strong>Media Volume Trends</strong>
              <div style={{ fontSize: 12, color: "#6b7280" }}>
                Daily volume across electronic channels
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>Last 7 days</div>
          </div>
          <div className="fake-chart-lines" />
          <div className="fake-chart-xaxis">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        <div className="card top-sources-card">
          <div className="card-title">Top Sources</div>
          <div className="bar-row">
            <span className="bar-label">YouTube</span>
            <div className="bar-track">
              <div className="bar-fill youtube" style={{ width: "78%" }} />
            </div>
            <span style={{ width: 32, textAlign: "right", fontSize: 12 }}>
              78%
            </span>
          </div>
          <div className="bar-row">
            <span className="bar-label">Twitter / X</span>
            <div className="bar-track">
              <div className="bar-fill twitter" style={{ width: "64%" }} />
            </div>
            <span style={{ width: 32, textAlign: "right", fontSize: 12 }}>
              64%
            </span>
          </div>
          <div className="bar-row">
            <span className="bar-label">Online News</span>
            <div className="bar-track">
              <div className="bar-fill online" style={{ width: "45%" }} />
            </div>
            <span style={{ width: 32, textAlign: "right", fontSize: 12 }}>
              45%
            </span>
          </div>
          <div className="bar-row">
            <span className="bar-label">LinkedIn</span>
            <div className="bar-track">
              <div className="bar-fill linkedin" style={{ width: "32%" }} />
            </div>
            <span style={{ width: 32, textAlign: "right", fontSize: 12 }}>
              32%
            </span>
          </div>

          <div className="ai-insight">
            <strong>AI Insight</strong>
            <div>
              Social volume spiked on Wednesday due to a viral tech review.
              Sentiment remains largely positive across electronic media
              channels.
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

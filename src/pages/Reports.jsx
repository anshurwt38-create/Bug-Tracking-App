
import React from "react";
import "./Reports.css";

const Reports = () => {
  const bugs = [
    { id: "BUG-101", title: "Login button not working", priority: "High", status: "Open" },
    { id: "BUG-102", title: "Dashboard loading slowly", priority: "Medium", status: "In Progress" },
    { id: "BUG-103", title: "Incorrect user profile image", priority: "Low", status: "Resolved" },
    { id: "BUG-104", title: "Payment page error", priority: "High", status: "Open" },
    { id: "BUG-105", title: "Search filter not working", priority: "Medium", status: "Resolved" },
    { id: "BUG-106", title: "Logout button issue", priority: "Low", status: "In Progress" },
  ];

  const totalBugs = bugs.length;
  const openBugs = bugs.filter(bug => bug.status === "Open").length;
  const inProgress = bugs.filter(bug => bug.status === "In Progress").length;
  const resolved = bugs.filter(bug => bug.status === "Resolved").length;

  const highPriority = bugs.filter(bug => bug.priority === "High").length;
  const mediumPriority = bugs.filter(bug => bug.priority === "Medium").length;
  const lowPriority = bugs.filter(bug => bug.priority === "Low").length;

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h1>Reports</h1>
          <p>Track and analyze your bug management performance.</p>
        </div>
        <button onClick={() => window.print()}>Download / Print Report</button>
      </div>

      {/* Summary Cards */}
      <div className="report-stats">
        <div className="report-card">
          <h3>Total Bugs</h3>
          <h2>{totalBugs}</h2>
        </div>

        <div className="report-card">
          <h3>Open Bugs</h3>
          <h2>{openBugs}</h2>
        </div>

        <div className="report-card">
          <h3>In Progress</h3>
          <h2>{inProgress}</h2>
        </div>

        <div className="report-card">
          <h3>Resolved Bugs</h3>
          <h2>{resolved}</h2>
        </div>
      </div>

      {/* Status Report */}
      <div className="report-section">
        <h2>Bug Status Overview</h2>

        <div className="report-bar">
          <span>Open</span>
          <div className="bar-background">
            <div
              className="bar-fill open-fill"
              style={{ width: `${(openBugs / totalBugs) * 100}%` }}
            ></div>
          </div>
          <strong>{openBugs}</strong>
        </div>

        <div className="report-bar">
          <span>In Progress</span>
          <div className="bar-background">
            <div
              className="bar-fill progress-fill"
              style={{ width: `${(inProgress / totalBugs) * 100}%` }}
            ></div>
          </div>
          <strong>{inProgress}</strong>
        </div>

        <div className="report-bar">
          <span>Resolved</span>
          <div className="bar-background">
            <div
              className="bar-fill resolved-fill"
              style={{ width: `${(resolved / totalBugs) * 100}%` }}
            ></div>
          </div>
          <strong>{resolved}</strong>
        </div>
      </div>

      {/* Priority Report */}
      <div className="report-section">
        <h2>Priority Overview</h2>

        <div className="priority-report">
          <div className="priority-box high">
            <h3>High Priority</h3>
            <h2>{highPriority}</h2>
          </div>

          <div className="priority-box medium">
            <h3>Medium Priority</h3>
            <h2>{mediumPriority}</h2>
          </div>

          <div className="priority-box low">
            <h3>Low Priority</h3>
            <h2>{lowPriority}</h2>
          </div>
        </div>
      </div>

      {/* Recent Bugs Table */}
      <div className="report-section">
        <h2>Recent Bug Report</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Bug ID</th>
                <th>Bug Title</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bugs.map(bug => (
                <tr key={bug.id}>
                  <td>{bug.id}</td>
                  <td>{bug.title}</td>
                  <td>{bug.priority}</td>
                  <td>
                    <span className={`status-badge ${bug.status.toLowerCase().replace(" ", "-")}`}>
                      {bug.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;

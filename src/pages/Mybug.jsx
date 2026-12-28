
import { useState } from "react";
import "./Mybug.css";

const myBugData = [
  {
    id: "BUG-102",
    title: "Page loading slowly",
    project: "E-commerce",
    priority: "Medium",
    status: "In Progress",
    date: "21 Dec 2026",
  },
  {
    id: "BUG-105",
    title: "Forgot password link broken",
    project: "E-commerce",
    priority: "High",
    status: "Testing",
    date: "18 Dec 2026",
  },
  {
    id: "BUG-106",
    title: "Dashboard data not updating",
    project: "Bug Tracker",
    priority: "Critical",
    status: "Open",
    date: "17 Dec 2026",
  },
  {
    id: "BUG-108",
    title: "Profile image not uploading",
    project: "Bug Tracker",
    priority: "Low",
    status: "Resolved",
    date: "15 Dec 2026",
  },
];

function MyBugs() {
  const [bugs, setBugs] = useState(myBugData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredBugs = bugs.filter((bug) => {
    const matchesSearch =
      bug.title.toLowerCase().includes(search.toLowerCase()) ||
      bug.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || bug.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id, newStatus) => {
    setBugs((previous) =>
      previous.map((bug) =>
        bug.id === id ? { ...bug, status: newStatus } : bug
      )
    );
  };

  return (
    <div className="my-bugs-page">

      <div className="my-bugs-heading">
        <div>
          <h1>My Bugs</h1>
          <p>Track and manage bugs assigned to you.</p>
        </div>
      </div>

      <div className="my-bugs-stats">

        <div className="my-stat-card">
          <span>Total Assigned</span>
          <h2>{bugs.length}</h2>
        </div>

        <div className="my-stat-card">
          <span>Open</span>
          <h2>{bugs.filter((b) => b.status === "Open").length}</h2>
        </div>

        <div className="my-stat-card">
          <span>In Progress</span>
          <h2>{bugs.filter((b) => b.status === "In Progress").length}</h2>
        </div>

        <div className="my-stat-card">
          <span>Resolved</span>
          <h2>{bugs.filter((b) => b.status === "Resolved").length}</h2>
        </div>

      </div>

      <div className="my-bugs-container">

        <div className="my-bugs-filters">

          <input
            type="text"
            placeholder="Search bugs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Testing">Testing</option>
            <option value="Resolved">Resolved</option>
          </select>

        </div>

        <div className="my-bugs-table-wrapper">

          <table>
            <thead>
              <tr>
                <th>Bug ID</th>
                <th>Bug Title</th>
                <th>Project</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Reported Date</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredBugs.length > 0 ? (
                filteredBugs.map((bug) => (
                  <tr key={bug.id}>
                    <td>{bug.id}</td>
                    <td>{bug.title}</td>
                    <td>{bug.project}</td>

                    <td>
                      <span className={`my-priority ${bug.priority.toLowerCase()}`}>
                        {bug.priority}
                      </span>
                    </td>

                    <td>
                      <span className={`my-status ${bug.status.toLowerCase().replace(" ", "-")}`}>
                        {bug.status}
                      </span>
                    </td>

                    <td>{bug.date}</td>

                    <td>
                      <select
                        value={bug.status}
                        onChange={(e) =>
                          updateStatus(bug.id, e.target.value)
                        }
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Testing">Testing</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-message">
                    No assigned bugs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default MyBugs;

import React from 'react'
import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

const stats = [
  {
    title: "Total Bugs",
    number: 120,
    change: "+12%",
    icon: "🐞",
  },
  {
    title: "Open Bugs",
    number: 35,
    change: "+5%",
    icon: "📂",
  },
  {
    title: "In Progress",
    number: 28,
    change: "+8%",
    icon: "⚙️",
  },
  {
    title: "Resolved Bugs",
    number: 57,
    change: "+15%",
    icon: "✅",
  },
];

const bugs = [
  {
    id: "BUG-101",
    title: "Login button not working",
    project: "Bug Tracker",
    priority: "High",
    status: "Open",
    assigned: "Rahul",
  },
  {
    id: "BUG-102",
    title: "Page loading slowly",
    project: "E-commerce",
    priority: "Medium",
    status: "In Progress",
    assigned: "Anshu",
  },
  {
    id: "BUG-103",
    title: "Incorrect password validation",
    project: "Bug Tracker",
    priority: "Critical",
    status: "Open",
    assigned: "Priya",
  },
  {
    id: "BUG-104",
    title: "Navbar alignment issue",
    project: "Portfolio",
    priority: "Low",
    status: "Resolved",
    assigned: "Aman",
  },
];




function Dashboard() {
  const navigate = useNavigate();
  const handleCreateBug = () => {
  navigate("./bugs/create");
};
  
   
  return (
   
    
    <div className="dashboard">
         


      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your bug tracking overview.</p>
        </div>

        <button className="create-button" onClick={handleCreateBug}>
          + Create Bug
        </button>
      </div>

      {/* Statistics Cards */}

      <div className="stats-container">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-top">
              <span>{item.title}</span>
              <span className="stat-icon">{item.icon}</span>
            </div>

            <h2>{item.number}</h2>
            <p>{item.change} from last month</p>
          </div>
        ))}
      </div>

      {/* Bug Status */}

      <div className="dashboard-section">
        <h2>Bug Status Overview</h2>

        <div className="status-container">
          <div className="status-item">
            <span>Open</span>
            <strong>35</strong>
          </div>

          <div className="status-item">
            <span>In Progress</span>
            <strong>28</strong>
          </div>

          <div className="status-item">
            <span>Resolved</span>
            <strong>57</strong>
          </div>
        </div>
      </div>

      {/* Recent Bugs Table */}

      <div className="dashboard-section">
        <h2>Recent Bugs</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Bug ID</th>
                <th>Title</th>
                <th>Project</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bugs.map((bug) => (
                <tr key={bug.id}>
                  <td>{bug.id}</td>
                  <td>{bug.title}</td>
                  <td>{bug.project}</td>
                  <td>{bug.assigned}</td>
                  <td>
                    <span className={`priority ${bug.priority.toLowerCase()}`}>
                      {bug.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`status ${bug.status.toLowerCase().replace(" ", "-")}`}>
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
}

export default Dashboard;

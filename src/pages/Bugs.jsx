
// import { useState } from "react";
// import "./Bugs.css";

// const initialBugs = [
//   {
//     id: "BUG-101",
//     title: "Login button not working",
//     project: "Bug Tracker",
//     assigned: "Rahul",
//     priority: "High",
//     severity: "Major",
//     status: "Open",
//     date: "22 Dec 2026",
//   },
//   {
//     id: "BUG-102",
//     title: "Page loading slowly",
//     project: "E-commerce",
//     assigned: "Anshu",
//     priority: "Medium",
//     severity: "Minor",
//     status: "In Progress",
//     date: "21 Dec 2026",
//   },
//   {
//     id: "BUG-103",
//     title: "Password validation error",
//     project: "Bug Tracker",
//     assigned: "Priya",
//     priority: "Critical",
//     severity: "Critical",
//     status: "Open",
//     date: "20 Dec 2026",
//   },
//   {
//     id: "BUG-104",
//     title: "Navbar alignment issue",
//     project: "Portfolio",
//     assigned: "Aman",
//     priority: "Low",
//     severity: "Minor",
//     status: "Resolved",
//     date: "19 Dec 2026",
//   },
//   {
//     id: "BUG-105",
//     title: "Forgot password link broken",
//     project: "E-commerce",
//     assigned: "Rahul",
//     priority: "High",
//     severity: "Major",
//     status: "Testing",
//     date: "18 Dec 2026",
//   },
// ];

// function Bugs() {
//   const [bugs, setBugs] = useState(initialBugs);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [priorityFilter, setPriorityFilter] = useState("All");

//   const filteredBugs = bugs.filter((bug) => {
//     const matchesSearch =
//       bug.title.toLowerCase().includes(search.toLowerCase()) ||
//       bug.id.toLowerCase().includes(search.toLowerCase());

//     const matchesStatus =
//       statusFilter === "All" || bug.status === statusFilter;

//     const matchesPriority =
//       priorityFilter === "All" || bug.priority === priorityFilter;

//     return matchesSearch && matchesStatus && matchesPriority;
//   });

//   const changeStatus = (id, newStatus) => {
//     setBugs((previousBugs) =>
//       previousBugs.map((bug) =>
//         bug.id === id ? { ...bug, status: newStatus } : bug
//       )
//     );
//   };

//   const deleteBug = (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this bug?");

//     if (confirmDelete) {
//       setBugs((previousBugs) =>
//         previousBugs.filter((bug) => bug.id !== id)
//       );
//     }
//   };

//   return (
//     <div className="bugs-page">

//       <div className="bugs-heading">
//         <div>
//           <h1>All Bugs</h1>
//           <p>Manage and track all reported bugs.</p>
//         </div>

//         <button className="add-bug-btn">
//           + Create Bug
//         </button>
//       </div>

//       <div className="bug-stats">
//         <div className="bug-stat-card">
//           <span>Total Bugs</span>
//           <h2>{bugs.length}</h2>
//         </div>

//         <div className="bug-stat-card">
//           <span>Open Bugs</span>
//           <h2>{bugs.filter((b) => b.status === "Open").length}</h2>
//         </div>

//         <div className="bug-stat-card">
//           <span>In Progress</span>
//           <h2>{bugs.filter((b) => b.status === "In Progress").length}</h2>
//         </div>

//         <div className="bug-stat-card">
//           <span>Resolved</span>
//           <h2>{bugs.filter((b) => b.status === "Resolved").length}</h2>
//         </div>
//       </div>

//       <div className="bugs-table-container">

//         <div className="bug-filters">
//           <input
//             type="text"
//             placeholder="Search by bug ID or title..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//           >
//             <option value="All">All Status</option>
//             <option value="Open">Open</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Testing">Testing</option>
//             <option value="Resolved">Resolved</option>
//           </select>

//           <select
//             value={priorityFilter}
//             onChange={(e) => setPriorityFilter(e.target.value)}
//           >
//             <option value="All">All Priority</option>
//             <option value="Critical">Critical</option>
//             <option value="High">High</option>
//             <option value="Medium">Medium</option>
//             <option value="Low">Low</option>
//           </select>
//         </div>

//         <div className="table-scroll">
//           <table>
//             <thead>
//               <tr>
//                 <th>Bug ID</th>
//                 <th>Bug Title</th>
//                 <th>Project</th>
//                 <th>Assigned To</th>
//                 <th>Priority</th>
//                 <th>Severity</th>
//                 <th>Status</th>
//                 <th>Reported Date</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredBugs.length > 0 ? (
//                 filteredBugs.map((bug) => (
//                   <tr key={bug.id}>
//                     <td>{bug.id}</td>
//                     <td>{bug.title}</td>
//                     <td>{bug.project}</td>
//                     <td>{bug.assigned}</td>

//                     <td>
//                       <span className={`priority-badge ${bug.priority.toLowerCase()}`}>
//                         {bug.priority}
//                       </span>
//                     </td>

//                     <td>{bug.severity}</td>

//                     <td>
//                       <span className={`status-badge ${bug.status.toLowerCase().replace(" ", "-")}`}>
//                         {bug.status}
//                       </span>
//                     </td>

//                     <td>{bug.date}</td>

//                     <td>
//                       <select
//                         value={bug.status}
//                         onChange={(e) => changeStatus(bug.id, e.target.value)}
//                       >
//                         <option value="Open">Open</option>
//                         <option value="In Progress">In Progress</option>
//                         <option value="Testing">Testing</option>
//                         <option value="Resolved">Resolved</option>
//                       </select>

//                       <button
//                         className="delete-btn"
//                         onClick={() => deleteBug(bug.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="9" className="no-bugs">
//                     No bugs found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Bugs;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getBugs, getBug, updateStatus, removeBug } from "../Services/Api";
import "./Bugs.css";

const STATUSES = ["Open", "In Progress", "Testing", "Resolved"];
const PRIORITIES = ["Critical", "High", "Medium", "Low"];

function Bugs() {
  const navigate = useNavigate();
  const [bugs, setBugs] = useState([]);
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    getBugs().then(setBugs).catch((error) => alert(error.message));
  }, []);

  const filteredBugs = bugs.filter((bug) => {
    const text = search.toLowerCase();
    const matchesSearch =
      bug.title.toLowerCase().includes(text) || bug.id.toLowerCase().includes(text);
    const matchesStatus = statusFilter === "All" || bug.status === statusFilter;
    const matchesPriority = priorityFilter === "All" || bug.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const changeStatus = async (id, newStatus) => {
    try {
      const updated = await updateStatus(id, newStatus);
      setBugs((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteBug = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bug?")) return;
    try {
      await removeBug(id);
      setBugs((prev) => prev.filter((b) => b.id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const showScreenshot = async (id) => {
    try {
      const bug = await getBug(id);
      setImage(bug.screenshot);
    } catch (error) {
      alert(error.message);
    }
  };

  const count = (status) => bugs.filter((b) => b.status === status).length;

  return (
    <div className="bugs-page">
      <div className="bugs-heading">
        <div>
          <h1>All Bugs</h1>
          <p>Manage and track all reported bugs.</p>
        </div>
        <button className="add-bug-btn" onClick={() => navigate("/dashboard/bugs/create")}>
          + Create Bug
        </button>
      </div>

      {image && (
        <div
          onClick={() => setImage("")}
          style={{
            position: "fixed", inset: 0, zIndex: 1000, padding: "20px",
            background: "rgba(0,0,0,0.8)", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}
        >
          <img src={image} alt="Bug screenshot" style={{ maxWidth: "100%", maxHeight: "100%" }} />
        </div>
      )}

      <div className="bug-stats">
        <div className="bug-stat-card"><span>Total Bugs</span><h2>{bugs.length}</h2></div>
        <div className="bug-stat-card"><span>Open Bugs</span><h2>{count("Open")}</h2></div>
        <div className="bug-stat-card"><span>In Progress</span><h2>{count("In Progress")}</h2></div>
        <div className="bug-stat-card"><span>Resolved</span><h2>{count("Resolved")}</h2></div>
      </div>

      <div className="bugs-table-container">
        <div className="bug-filters">
          <input
            type="text"
            placeholder="Search by bug ID or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Status</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
            <option value="All">All Priority</option>
            {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Bug ID</th><th>Bug Title</th><th>Project</th>
                <th>Assigned To</th><th>Priority</th><th>Severity</th>
                <th>Status</th><th>Reported Date</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBugs.length > 0 ? (
                filteredBugs.map((bug) => (
                  <tr key={bug.id}>
                    <td>{bug.id}</td>
                    <td>
                      {bug.title}
                      {bug.hasScreenshot && (
                        <button type="button" onClick={() => showScreenshot(bug.id)}>
                          View screenshot
                        </button>
                      )}
                    </td>
                    <td>{bug.project}</td>
                    <td>{bug.assigned}</td>
                    <td>
                      <span className={`priority-badge ${bug.priority.toLowerCase()}`}>
                        {bug.priority}
                      </span>
                    </td>
                    <td>{bug.severity}</td>
                    <td>
                      <span className={`status-badge ${bug.status.toLowerCase().replace(" ", "-")}`}>
                        {bug.status}
                      </span>
                    </td>
                    <td>{bug.date}</td>
                    <td>
                      <select value={bug.status} onChange={(e) => changeStatus(bug.id, e.target.value)}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <button className="delete-btn" onClick={() => deleteBug(bug.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="9" className="no-bugs">No bugs found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Bugs;

import { useState } from "react";
import "./Projects.css";
const initialProjects = [
  {
    id: "PRJ-101",
    name: "Bug Tracking System",
    description: "A system to report and manage software bugs.",
    manager: "Anshu",
    startDate: "10 Dec 2026",
    totalBugs: 25,
    status: "Active",
  },
  {
    id: "PRJ-102",
    name: "E-commerce Website",
    description: "Online shopping and product management platform.",
    manager: "Rahul",
    startDate: "05 Dec 2026",
    totalBugs: 18,
    status: "Active",
  },
  {
    id: "PRJ-103",
    name: "Portfolio Website",
    description: "Personal portfolio website development.",
    manager: "Priya",
    startDate: "01 Nov 2026",
    totalBugs: 12,
    status: "Completed",
  },
  {
    id: "PRJ-104",
    name: "CRM Application",
    description: "Customer relationship management software.",
    manager: "Aman",
    startDate: "15 Dec 2026",
    totalBugs: 8,
    status: "On Hold",
  },
];

function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);

  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    manager: "",
    startDate: "",
    status: "Active",
  });

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleChange = (e) => {
    setNewProject({
      ...newProject,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const project = {
      id: `PRJ-${Date.now().toString().slice(-6)}`,
      ...newProject,
      totalBugs: 0,
    };

    setProjects((previous) => [...previous, project]);

    setNewProject({
      name: "",
      description: "",
      manager: "",
      startDate: "",
      status: "Active",
    });

    setShowForm(false);
  };

  const deleteProject = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjects((previous) =>
        previous.filter((project) => project.id !== id)
      );
    }
  };

  return (
    <div className="projects-page">

      <div className="projects-heading">
        <div>
          <h1>Projects</h1>
          <p>Manage and monitor all your projects.</p>
        </div>

        <button
          className="add-project-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Project
        </button>
      </div>

      <div className="project-stats">
        <div className="project-stat-card">
          <span>Total Projects</span>
          <h2>{projects.length}</h2>
        </div>

        <div className="project-stat-card">
          <span>Active Projects</span>
          <h2>{projects.filter(p => p.status === "Active").length}</h2>
        </div>

        <div className="project-stat-card">
          <span>Completed Projects</span>
          <h2>{projects.filter(p => p.status === "Completed").length}</h2>
        </div>

        <div className="project-stat-card">
          <span>Total Bugs</span>
          <h2>{projects.reduce((total, p) => total + p.totalBugs, 0)}</h2>
        </div>
      </div>

      {showForm && (
        <form className="project-form" onSubmit={handleSubmit}>
          <h2>Add New Project</h2>

          <div className="project-form-grid">
            <div>
              <label>Project Name *</label>
              <input
                type="text"
                name="name"
                value={newProject.name}
                onChange={handleChange}
                placeholder="Enter project name"
                required
              />
            </div>

            <div>
              <label>Project Manager *</label>
              <input
                type="text"
                name="manager"
                value={newProject.manager}
                onChange={handleChange}
                placeholder="Enter manager name"
                required
              />
            </div>

            <div>
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={newProject.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Status</label>
              <select
                name="status"
                value={newProject.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="project-description">
              <label>Description *</label>
              <textarea
                name="description"
                value={newProject.description}
                onChange={handleChange}
                placeholder="Describe your project"
                required
              />
            </div>
          </div>

          <div className="project-form-actions">
            <button
              type="button"
              className="cancel-project-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button type="submit" className="save-project-btn">
              Save Project
            </button>
          </div>
        </form>
      )}

      <div className="projects-container">

        <div className="project-filters">
          <input
            type="text"
            placeholder="Search by project name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="On Hold">On Hold</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="projects-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Project ID</th>
                <th>Project Name</th>
                <th>Project Manager</th>
                <th>Start Date</th>
                <th>Total Bugs</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td>{project.id}</td>
                    <td>
                      <strong>{project.name}</strong>
                      <p className="project-description-text">
                        {project.description}
                      </p>
                    </td>
                    <td>{project.manager}</td>
                    <td>{project.startDate}</td>
                    <td>{project.totalBugs}</td>

                    <td>
                      <span className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}>
                        {project.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="delete-project-btn"
                        onClick={() => deleteProject(project.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-projects">
                    No projects found.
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

export default Projects;

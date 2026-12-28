
import { useState } from "react";
import "./User.css";

const initialUser = [
  {
    id: "USR-101",
    name: "Anshu Rawat",
    email: "anshu@example.com",
    role: "Tester",
    assignedBugs: 8,
    status: "Active",
  },
  {
    id: "USR-102",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    role: "Developer",
    assignedBugs: 12,
    status: "Active",
  },
  {
    id: "USR-103",
    name: "Priya Singh",
    email: "priya@example.com",
    role: "Admin",
    assignedBugs: 5,
    status: "Active",
  },
  {
    id: "USR-104",
    name: "Aman Verma",
    email: "aman@example.com",
    role: "Developer",
    assignedBugs: 6,
    status: "Inactive",
  },
];

function Users() {
  const [users, setUsers] = useState(initialUser);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "Tester",
  });

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.id.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const handleChange = (e) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = {
      id: `USR-${Date.now().toString().slice(-6)}`,
      ...newUser,
      assignedBugs: 0,
      status: "Active",
    };

    setUsers((previous) => [...previous, user]);

    setNewUser({
      name: "",
      email: "",
      role: "Tester",
    });

    setShowForm(false);
  };

  const changeStatus = (id, newStatus) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id ? { ...user, status: newStatus } : user
      )
    );
  };

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((previous) =>
        previous.filter((user) => user.id !== id)
      );
    }
  };

  return (
    <div className="users-page">

      <div className="users-heading">
        <div>
          <h1>Users Management</h1>
          <p>Manage your team members and their roles.</p>
        </div>

        <button
          className="add-user-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add User
        </button>
      </div>

      {/* Statistics */}

      <div className="user-stats">

        <div className="user-stat-card">
          <span>Total Users</span>
          <h2>{users.length}</h2>
        </div>

        <div className="user-stat-card">
          <span>Admins</span>
          <h2>{users.filter((u) => u.role === "Admin").length}</h2>
        </div>

        <div className="user-stat-card">
          <span>Developers</span>
          <h2>{users.filter((u) => u.role === "Developer").length}</h2>
        </div>

        <div className="user-stat-card">
          <span>Testers</span>
          <h2>{users.filter((u) => u.role === "Tester").length}</h2>
        </div>

      </div>

      {/* Add User Form */}

      {showForm && (
        <form className="user-form" onSubmit={handleSubmit}>
          <h2>Add New User</h2>

          <div className="user-form-grid">

            <div>
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={newUser.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div>
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={newUser.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>

            <div>
              <label>User Role *</label>
              <select
                name="role"
                value={newUser.role}
                onChange={handleChange}
              >
                <option value="Admin">Admin</option>
                <option value="Developer">Developer</option>
                <option value="Tester">Tester</option>
              </select>
            </div>

          </div>

          <div className="user-form-actions">
            <button
              type="button"
              className="cancel-user-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button type="submit" className="save-user-btn">
              Save User
            </button>
          </div>
        </form>
      )}

      {/* Users Table */}

      <div className="users-container">

        <div className="user-filters">

          <input
            type="text"
            placeholder="Search by name, email or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Developer">Developer</option>
            <option value="Tester">Tester</option>
          </select>

        </div>

        <div className="users-table-wrapper">

          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Assigned Bugs</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>

                    <td>{user.id}</td>

                    <td>
                      <strong>{user.name}</strong>
                    </td>

                    <td>{user.email}</td>

                    <td>
                      <span className={`user-role ${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>

                    <td>{user.assignedBugs}</td>

                    <td>
                      <span className={`user-status ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <select
                        value={user.status}
                        onChange={(e) =>
                          changeStatus(user.id, e.target.value)
                        }
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>

                      <button
                        className="delete-user-btn"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-users">
                    No users found.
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

export default Users;

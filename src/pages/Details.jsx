import { useState } from "react";
import "./Details.css";

function Details() {
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const query = search.trim().toLowerCase();

    const found = users.find(
      (u) =>
        String(u.id ?? "").toLowerCase() === query ||
        String(u.username ?? "").toLowerCase() === query
    );

    setUser(found || null);
    setMessage(found ? "" : "No user found.");
  };

  return (
    <div className="details-page">
      <h2>User Details</h2>

      <form onSubmit={handleSearch}>
        <input
          placeholder="Enter ID or username"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          required
        />
        <button type="submit">Search</button>
      </form>

      {message && <p>{message}</p>}

      {user && (
        <div className="details-card">
          {["id", "username", "name", "email", "role", "status"]
            .filter((key) => user[key] != null)
            .map((key) => (
              <p key={key}>
                <strong>{key.toUpperCase()}:</strong> {user[key]}
              </p>
            ))}
        </div>
      )}
    </div>
  );
}

export default Details;
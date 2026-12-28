
import React, { useState } from "react";
import "./Settings.css";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "Anshu Rawat",
    email: "anshu@example.com",
    role: "Tester",
    company: "Bug Tracking System",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    assignedBug: true,
    bugUpdates: true,
    projectUpdates: false,
  });

  const [appearance, setAppearance] = useState("light");

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  const handlePasswordChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = (e) => {
    e.preventDefault();
    alert("Profile settings saved successfully!");
  };

  const saveNotifications = () => {
    alert("Notification preferences saved!");
  };

  const updatePassword = (e) => {
    e.preventDefault();

    if (password.newPassword !== password.confirm) {
      alert("New password and confirm password do not match!");
      return;
    }

    if (!password.current || !password.newPassword) {
      alert("Please fill in all password fields.");
      return;
    }

    alert("Password update request submitted!");

    setPassword({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account and application preferences.</p>
      </div>

      {/* Profile Settings */}
      <section className="settings-card">
        <h2>Profile Settings</h2>
        <p className="settings-description">
          Update your personal information.
        </p>

        <form onSubmit={saveProfile}>
          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
              />
            </div>

            <div className="settings-field">
              <label>Role</label>
              <input
                type="text"
                value={profile.role}
                disabled
              />
            </div>

            <div className="settings-field">
              <label>Company</label>
              <input
                type="text"
                name="company"
                value={profile.company}
                onChange={handleProfileChange}
              />
            </div>
          </div>

          <button type="submit" className="save-btn">
            Save Profile
          </button>
        </form>
      </section>

      {/* Notification Settings */}
      <section className="settings-card">
        <h2>Notification Settings</h2>
        <p className="settings-description">
          Choose which notifications you want to receive.
        </p>

        <div className="notification-list">
          <label>
            <span>
              <strong>Email Notifications</strong>
              <small>Receive notifications through email.</small>
            </span>
            <input
              type="checkbox"
              name="email"
              checked={notifications.email}
              onChange={handleNotificationChange}
            />
          </label>

          <label>
            <span>
              <strong>Assigned Bug Notifications</strong>
              <small>Get notified when a bug is assigned to you.</small>
            </span>
            <input
              type="checkbox"
              name="assignedBug"
              checked={notifications.assignedBug}
              onChange={handleNotificationChange}
            />
          </label>

          <label>
            <span>
              <strong>Bug Status Updates</strong>
              <small>Receive updates when bug status changes.</small>
            </span>
            <input
              type="checkbox"
              name="bugUpdates"
              checked={notifications.bugUpdates}
              onChange={handleNotificationChange}
            />
          </label>

          <label>
            <span>
              <strong>Project Updates</strong>
              <small>Receive notifications about project activities.</small>
            </span>
            <input
              type="checkbox"
              name="projectUpdates"
              checked={notifications.projectUpdates}
              onChange={handleNotificationChange}
            />
          </label>
        </div>

        <button className="save-btn" onClick={saveNotifications}>
          Save Notifications
        </button>
      </section>

      {/* Appearance Settings */}
      <section className="settings-card">
        <h2>Appearance Settings</h2>
        <p className="settings-description">
          Choose how the application looks.
        </p>

        <div className="settings-field">
          <label>Theme</label>
          <select
            value={appearance}
            onChange={(e) => setAppearance(e.target.value)}
          >
            <option value="light">Light Mode</option>
            <option value="dark">Dark Mode</option>
          </select>
        </div>

        <p className="theme-preview">
          Selected theme: {appearance === "light" ? "Light" : "Dark"}
        </p>
      </section>

      {/* Security Settings */}
      <section className="settings-card">
        <h2>Security Settings</h2>
        <p className="settings-description">
          Change your account password.
        </p>

        <form onSubmit={updatePassword}>
          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Current Password</label>
              <input
                type="password"
                name="current"
                value={password.current}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={password.newPassword}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirm"
                value={password.confirm}
                onChange={handlePasswordChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="save-btn">
            Update Password
          </button>
        </form>
      </section>

    </div>
  );
};

export default Settings;


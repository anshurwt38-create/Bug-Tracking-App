
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    // Demo login credentials
    if (
      formData.email === "admin@example.com" &&
      formData.password === "admin123"
    ) {
      const user = {
        name: "Admin",
        email: formData.email,
        role: "Admin",
      };

      localStorage.setItem("user", JSON.stringify(user));

      if (rememberMe) {
        localStorage.setItem("token", "demo-token");
      } else {
        sessionStorage.setItem("token", "demo-token");
      }

      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <div className="login-left">
          <div className="login-brand">
            <span className="brand-icon">BT</span>
            <h2>BugTrack</h2>
          </div>

          <div className="login-welcome">
            <h1>Manage Bugs.<br />Build Better Software.</h1>
            <p>
              Track issues, manage projects and collaborate
              with your development team in one place.
            </p>
          </div>

          <div className="login-footer">
            Bug Tracking Management System
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-wrapper">

            <h2>Welcome Back!</h2>
            <p className="login-subtitle">
              Please enter your details to sign in.
            </p>

            <form onSubmit={handleLogin}>

              <div className="login-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="login-field">
                <label>Password</label>

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="show-password"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                  />
                  Remember me
                </label>

                <a href="/forgot-password">
                  Forgot password?
                </a>
              </div>

              {error && (
                <p className="login-error">{error}</p>
              )}

              <button type="submit" className="login-btn">
                Sign In
              </button>

            </form>

            <p className="login-bottom">
              Bug Tracking Management System
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;

// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styling/user/login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Tab state: "user" ya "admin"
  const [activeTab, setActiveTab] = useState("user");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Tab switch hone par fields clear karo
  const switchTab = (tab) => {
    setActiveTab(tab);
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email aur password dono bharo");
      return;
    }

    setLoading(true);
    try {
      const user = await login(email, password);

      // Admin tab se login kiya but role admin nahi
      if (activeTab === "admin" && user.role !== "admin") {
        setError("Aapke paas admin access nahi hai");
        setLoading(false);
        return;
      }

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      {/* Tab Buttons */}
      <div style={{
        display: "flex",
        marginBottom: "30px",
        borderRadius: "8px",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.1)",
        width: "350px",
        maxWidth: "100%",
      }}>
        <button
          type="button"
          onClick={() => switchTab("user")}
          style={{
            flex: 1,
            padding: "12px",
            background: activeTab === "user" ? "#b48a56" : "#1a1a1a",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            letterSpacing: "1px",
            transition: "0.3s",
            borderRadius: "0",
          }}
        >
          👤 User Login
        </button>
        <button
          type="button"
          onClick={() => switchTab("admin")}
          style={{
            flex: 1,
            padding: "12px",
            background: activeTab === "admin" ? "#f0c060" : "#1a1a1a",
            color: activeTab === "admin" ? "#000" : "#fff",
            border: "none",
            borderLeft: "1px solid rgba(255,255,255,0.1)",
            cursor: "pointer",
            fontSize: "14px",
            letterSpacing: "1px",
            transition: "0.3s",
            borderRadius: "0",
          }}
        >
          ⚙️ Admin Login
        </button>
      </div>

      {/* Title */}
      <h1 style={{ color: activeTab === "admin" ? "#f0c060" : "#ffffff" }}>
        {activeTab === "admin" ? "Admin Login" : "Login"}
      </h1>

      {/* Error Message */}
      {error && (
        <p style={{
          color: "#ff4d4d",
          marginBottom: "16px",
          fontSize: "14px",
          width: "350px",
          maxWidth: "100%",
          textAlign: "center",
          background: "rgba(255,77,77,0.1)",
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid rgba(255,77,77,0.3)"
        }}>
          {error}
        </p>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <input
          type="email"
          placeholder={activeTab === "admin" ? "Admin Email" : "Email"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          style={{
            borderColor: activeTab === "admin" ? "rgba(240,192,96,0.3)" : "rgba(255,255,255,0.1)"
          }}
        />
        <input
          type="password"
          placeholder={activeTab === "admin" ? "Admin Password" : "Password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          style={{
            borderColor: activeTab === "admin" ? "rgba(240,192,96,0.3)" : "rgba(255,255,255,0.1)"
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            background: activeTab === "admin"
              ? (loading ? "#8a7040" : "#f0c060")
              : (loading ? "#8a6a3a" : "#b48a56"),
            color: activeTab === "admin" ? "#000" : "#fff",
          }}
        >
          {loading
            ? "Login ho raha hai..."
            : activeTab === "admin" ? "⚙️ Admin Login" : "Login"
          }
        </button>
      </form>

      {/* Register link - sirf user tab me */}
      {activeTab === "user" && (
        <p style={{ marginTop: "20px", color: "#aaa", fontSize: "14px" }}>
          Account nahi hai?{" "}
          <Link to="/register" style={{ color: "#b48a56", textDecoration: "none" }}>
            Register karo
          </Link>
        </p>
      )}

    </div>
  );
}
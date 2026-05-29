// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styling/user/register.css";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Sabhi fields bharna zaroori hai");
      return;
    }

    if (password.length < 6) {
      setError("Password kam se kam 6 characters ka hona chahiye");
      return;
    }

    if (password !== confirmPassword) {
      setError("Dono passwords match nahi kar rahe");
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h1>Register</h1>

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

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Aapka Naam"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <input
          type="password"
          placeholder="Password (min 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password dobara likhein"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Register ho raha hai..." : "Register"}
        </button>
      </form>

      <p style={{ marginTop: "20px", color: "#aaa", fontSize: "14px" }}>
        Pehle se account hai?{" "}
        <Link to="/login" style={{ color: "#b48a56", textDecoration: "none" }}>
          Login karo
        </Link>
      </p>
    </div>
  );
}
// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // App open hone par localStorage se user load karo
  useEffect(() => {
    const stored = localStorage.getItem("perfume_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("perfume_user");
      }
    }
    setLoading(false);
  }, []);

  // Login function - backend se token leke save karo
  const login = async (email, password) => {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login fail ho gaya");
    setUser(data);
    localStorage.setItem("perfume_user", JSON.stringify(data));
    return data;
  };

  // Register function
  const register = async (name, email, password) => {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Register fail ho gaya");
    setUser(data);
    localStorage.setItem("perfume_user", JSON.stringify(data));
    return data;
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("perfume_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
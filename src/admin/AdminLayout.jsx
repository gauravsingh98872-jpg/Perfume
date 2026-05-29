// import AdminSidebar from "./AdminSidebar";
// import "../styling/admin/adminLay.css";

// export default function AdminLayout({ children }) {
//   return (
//     <div className="admin-layout">
//       <AdminSidebar />

//       <div className="admin-main">
//         {children}
//       </div>
//     </div>
//   );
// }

// src/admin/AdminLayout.jsx
import { Outlet, Navigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import { useAuth } from "../context/AuthContext";
import "../styling/admin/adminSide.css";
import "./AdminProduct.css";

export default function AdminLayout() {
  const { user, loading } = useAuth();

  // Auth load hone tak wait karo
  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0f0f0f",
        color: "#b48a56",
        fontSize: "18px",
        letterSpacing: "2px"
      }}>
        Loading...
      </div>
    );
  }

  // Logged in nahi hai toh login par bhejo
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Admin nahi hai toh home par bhejo
  if (user.role !== "admin") {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0f0f0f",
        color: "#fff",
        gap: "16px"
      }}>
        <h2 style={{ color: "#ff4d4d", fontSize: "24px" }}>⛔ Access Denied</h2>
        <p style={{ color: "#aaa" }}>Aapke paas admin access nahi hai</p>
        <a href="/" style={{ color: "#b48a56", textDecoration: "none" }}>← Home par jao</a>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
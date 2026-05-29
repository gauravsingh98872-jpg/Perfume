import { useState } from "react";
import "./AdminProduct.css";

const initialUsers = [
  { id: "#U01", name: "Priya Sharma", email: "priya@gmail.com", phone: "+91 98765 43210", joined: "01 May 2026", orders: 3, status: "Active" },
  { id: "#U02", name: "Rahul Mehta", email: "rahul@gmail.com", phone: "+91 87654 32109", joined: "28 Apr 2026", orders: 1, status: "Active" },
  { id: "#U03", name: "Sneha Kapoor", email: "sneha@gmail.com", phone: "+91 76543 21098", joined: "25 Apr 2026", orders: 2, status: "Blocked" },
  { id: "#U04", name: "Arjun Patel", email: "arjun@gmail.com", phone: "+91 65432 10987", joined: "20 Apr 2026", orders: 4, status: "Active" },
  { id: "#U05", name: "Meera Singh", email: "meera@gmail.com", phone: "+91 54321 09876", joined: "15 Apr 2026", orders: 2, status: "Active" },
  { id: "#U06", name: "Vikram Joshi", email: "vikram@gmail.com", phone: "+91 43210 98765", joined: "10 Apr 2026", orders: 0, status: "Blocked" },
  { id: "#U07", name: "Anjali Rao", email: "anjali@gmail.com", phone: "+91 32109 87654", joined: "05 Apr 2026", orders: 5, status: "Active" },
  { id: "#U08", name: "Karan Malhotra", email: "karan@gmail.com", phone: "+91 21098 76543", joined: "01 Apr 2026", orders: 1, status: "Active" },
];

export default function AdminUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = users
    .filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.id.toLowerCase().includes(search.toLowerCase())
    )
    .filter((u) => filter === "all" || u.status === filter);

  const handleToggleBlock = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" }
          : u
      )
    );
  };

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const active = users.filter((u) => u.status === "Active").length;
  const blocked = users.filter((u) => u.status === "Blocked").length;
  const totalOrders = users.reduce((sum, u) => sum + u.orders, 0);

  return (
    <div className="ap-wrapper">
      <div className="ap-header">
        <div>
          <h2 className="ap-title">Users</h2>
          <p className="ap-sub">ALL USERS — {users.length} TOTAL</p>
        </div>
        <div className="ap-controls">
          <input
            className="ap-search"
            type="text"
            placeholder="Search by name, email, ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="ap-sort"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Users</option>
            <option value="Active">Active</option>
            <option value="Blocked">Blocked</option>
          </select>
        </div>
      </div>

      <div className="dashboard-cards" style={{ marginBottom: "24px" }}>
        <div className="dash-card gold">
          <span className="card-label">TOTAL USERS</span>
          <h3 className="card-value">{users.length}</h3>
          <p className="trend up">▲ Registered</p>
        </div>
        <div className="dash-card green">
          <span className="card-label">ACTIVE</span>
          <h3 className="card-value">{active}</h3>
          <p className="trend up">▲ Active users</p>
        </div>
        <div className="dash-card red">
          <span className="card-label">BLOCKED</span>
          <h3 className="card-value">{blocked}</h3>
          <p className="trend" style={{ color: "var(--red)" }}>✕ Blocked users</p>
        </div>
        <div className="dash-card blue">
          <span className="card-label">TOTAL ORDERS</span>
          <h3 className="card-value" style={{ color: "var(--blue)" }}>{totalOrders}</h3>
          <p className="trend" style={{ color: "var(--blue)" }}>▲ All time</p>
        </div>
      </div>

      <div className="ap-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th>USER ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>JOINED</th>
              <th>ORDERS</th>
              <th>STATUS</th>
              <th style={{ textAlign: "right" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="ap-empty">NO USERS FOUND</td>
              </tr>
            ) : (
              filtered.map((u) => (
                <tr key={u.id} className="ap-row">
                  <td><span className="ap-rank">{u.id}</span></td>
                  <td><span className="ap-name">{u.name}</span></td>
                  <td><span style={{ fontSize: "12px", color: "var(--muted)" }}>{u.email}</span></td>
                  <td><span style={{ fontSize: "12px", color: "var(--muted)" }}>{u.phone}</span></td>
                  <td><span style={{ fontSize: "12px", color: "var(--muted)" }}>{u.joined}</span></td>
                  <td><span className="ap-price">{u.orders}</span></td>
                  <td>
                    <span className={`badge ${u.status === "Active" ? "badge-delivered" : "badge-pending"}`}>
                      {u.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div className="ap-actions">
                      <button
                        onClick={() => handleToggleBlock(u.id)}
                        style={{
                          fontFamily: "Jost, sans-serif",
                          fontSize: "9px",
                          letterSpacing: "2px",
                          padding: "6px 14px",
                          borderRadius: "2px",
                          cursor: "pointer",
                          background: "transparent",
                          border: `0.5px solid ${u.status === "Active" ? "rgba(224,82,82,0.4)" : "rgba(92,184,122,0.4)"}`,
                          color: u.status === "Active" ? "var(--red)" : "var(--green)",
                          transition: "all 0.2s",
                        }}
                      >
                        {u.status === "Active" ? "BLOCK" : "UNBLOCK"}
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(u.id)}>
                        DELETE
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
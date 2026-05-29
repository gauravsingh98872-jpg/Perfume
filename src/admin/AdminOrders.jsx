import { useState } from "react";
import "./AdminProduct.css";

const initialOrders = [
  { id: "#1001", customer: "Priya Sharma", product: "VALENTINO", amount: "₹2,499", date: "01 May 2026", status: "Delivered" },
  { id: "#1002", customer: "Rahul Mehta", product: "BLEU CHANEL", amount: "₹3,199", date: "30 Apr 2026", status: "Pending" },
  { id: "#1003", customer: "Sneha Kapoor", product: "TOM FORD", amount: "₹4,899", date: "29 Apr 2026", status: "Processing" },
  { id: "#1004", customer: "Arjun Patel", product: "SAUVAGE DIOR", amount: "₹4,899", date: "28 Apr 2026", status: "Delivered" },
  { id: "#1005", customer: "Meera Singh", product: "JAGUAR", amount: "₹2,899", date: "27 Apr 2026", status: "Pending" },
  { id: "#1006", customer: "Vikram Joshi", product: "COCO", amount: "₹4,899", date: "26 Apr 2026", status: "Processing" },
];

const statusClass = {
  Delivered: "badge-delivered",
  Pending: "badge-pending",
  Processing: "badge-processing",
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = orders
    .filter((o) =>
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase())
    )
    .filter((o) => filter === "all" || o.status === filter);

  const handleStatus = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
  };

  const handleDelete = (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const pending = orders.filter((o) => o.status === "Pending").length;
  const processing = orders.filter((o) => o.status === "Processing").length;

  return (
    <div className="ap-wrapper">
      <div className="ap-header">
        <div>
          <h2 className="ap-title">Orders</h2>
          <p className="ap-sub">ALL ORDERS — {orders.length} TOTAL</p>
        </div>
        <div className="ap-controls">
          <input
            className="ap-search"
            type="text"
            placeholder="Search by name, product, order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="ap-sort"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Delivered">Delivered</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
          </select>
        </div>
      </div>

      <div className="dashboard-cards" style={{ marginBottom: "24px" }}>
        <div className="dash-card gold">
          <span className="card-label">TOTAL ORDERS</span>
          <h3 className="card-value">{orders.length}</h3>
          <p className="trend up">▲ All orders</p>
        </div>
        <div className="dash-card green">
          <span className="card-label">DELIVERED</span>
          <h3 className="card-value">{delivered}</h3>
          <p className="trend up">▲ Completed</p>
        </div>
        <div className="dash-card blue">
          <span className="card-label">PROCESSING</span>
          <h3 className="card-value" style={{ color: "var(--blue)" }}>{processing}</h3>
          <p className="trend" style={{ color: "var(--blue)" }}>⚠ In progress</p>
        </div>
        <div className="dash-card red">
          <span className="card-label">PENDING</span>
          <h3 className="card-value">{pending}</h3>
          <p className="trend" style={{ color: "var(--red)" }}>✕ Awaiting</p>
        </div>
      </div>

      <div className="ap-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>CUSTOMER</th>
              <th>PRODUCT</th>
              <th>AMOUNT</th>
              <th>DATE</th>
              <th>STATUS</th>
              <th style={{ textAlign: "right" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="ap-empty">NO ORDERS FOUND</td>
              </tr>
            ) : (
              filtered.map((o) => (
                <tr key={o.id} className="ap-row">
                  <td><span className="ap-rank">{o.id}</span></td>
                  <td><span className="ap-name">{o.customer}</span></td>
                  <td><span style={{ fontSize: "12px", color: "var(--gold)" }}>{o.product}</span></td>
                  <td><span className="ap-price">{o.amount}</span></td>
                  <td><span style={{ fontSize: "12px", color: "var(--muted)" }}>{o.date}</span></td>
                  <td><span className={`badge ${statusClass[o.status]}`}>{o.status}</span></td>
                  <td>
                    <div className="ap-actions">
                      {o.status !== "Delivered" && (
                        <button className="btn-edit" onClick={() => handleStatus(o.id, "Delivered")}>
                          DELIVER
                        </button>
                      )}
                      {o.status === "Pending" && (
                        <button
                          onClick={() => handleStatus(o.id, "Processing")}
                          style={{
                            fontFamily: "Jost, sans-serif", fontSize: "9px",
                            letterSpacing: "2px", padding: "6px 14px",
                            borderRadius: "2px", cursor: "pointer",
                            background: "transparent",
                            border: "0.5px solid rgba(91,141,239,0.4)",
                            color: "var(--blue)", transition: "all 0.2s",
                          }}
                        >
                          PROCESS
                        </button>
                      )}
                      <button className="btn-delete" onClick={() => handleDelete(o.id)}>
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
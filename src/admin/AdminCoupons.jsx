import { useState } from "react";
import "./AdminProduct.css";

const initialCoupons = [
  {
    id: 1,
    code: "LUXE10",
    type: "Percentage",
    discount: 10,
    minOrder: 2000,
    expiry: "2026-06-30",
    status: "Active",
    usedCount: 24,
  },
  {
    id: 2,
    code: "FLAT500",
    type: "Flat",
    discount: 500,
    minOrder: 3000,
    expiry: "2026-05-31",
    status: "Active",
    usedCount: 12,
  },
  {
    id: 3,
    code: "WELCOME20",
    type: "Percentage",
    discount: 20,
    minOrder: 1000,
    expiry: "2026-04-30",
    status: "Expired",
    usedCount: 56,
  },
  {
    id: 4,
    code: "SUMMER15",
    type: "Percentage",
    discount: 15,
    minOrder: 2500,
    expiry: "2026-07-31",
    status: "Active",
    usedCount: 8,
  },
  {
    id: 5,
    code: "FLAT200",
    type: "Flat",
    discount: 200,
    minOrder: 1500,
    expiry: "2026-05-15",
    status: "Inactive",
    usedCount: 3,
  },
];

const emptyForm = {
  code: "",
  type: "Percentage",
  discount: "",
  minOrder: "",
  expiry: "",
  status: "Active",
};

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const filtered = coupons
    .filter((c) =>
      c.code.toLowerCase().includes(search.toLowerCase())
    )
    .filter((c) => filter === "all" || c.status === filter);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.code || !form.discount || !form.minOrder || !form.expiry) return;

    if (editId !== null) {
      setCoupons((prev) =>
        prev.map((c) =>
          c.id === editId ? { ...c, ...form, discount: Number(form.discount), minOrder: Number(form.minOrder) } : c
        )
      );
      setEditId(null);
    } else {
      const newCoupon = {
        id: Date.now(),
        ...form,
        discount: Number(form.discount),
        minOrder: Number(form.minOrder),
        usedCount: 0,
      };
      setCoupons((prev) => [newCoupon, ...prev]);
    }
    setForm(emptyForm);
    setShowForm(false);
  };

  const handleEdit = (c) => {
    setForm({
      code: c.code,
      type: c.type,
      discount: c.discount,
      minOrder: c.minOrder,
      expiry: c.expiry,
      status: c.status,
    });
    setEditId(c.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  const handleToggle = (id) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" }
          : c
      )
    );
  };

  const active = coupons.filter((c) => c.status === "Active").length;
  const inactive = coupons.filter((c) => c.status === "Inactive").length;
  const expired = coupons.filter((c) => c.status === "Expired").length;
  const totalUsed = coupons.reduce((sum, c) => sum + c.usedCount, 0);

  const inputStyle = {
    background: "var(--dark3)",
    border: "0.5px solid var(--border)",
    color: "var(--text)",
    fontFamily: "Jost, sans-serif",
    fontSize: "12px",
    padding: "9px 14px",
    borderRadius: "2px",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  const labelStyle = {
    fontSize: "10px",
    letterSpacing: "1.5px",
    color: "var(--muted)",
    display: "block",
    marginBottom: "6px",
  };

  return (
    <div className="ap-wrapper">
      {/* HEADER */}
      <div className="ap-header">
        <div>
          <h2 className="ap-title">Coupons</h2>
          <p className="ap-sub">DISCOUNT CODES — {coupons.length} TOTAL</p>
        </div>
        <div className="ap-controls">
          <input
            className="ap-search"
            type="text"
            placeholder="Search coupon code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="ap-sort"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Expired">Expired</option>
          </select>
          <button
            onClick={() => { setShowForm(!showForm); setForm(emptyForm); setEditId(null); }}
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "10px",
              letterSpacing: "2px",
              padding: "9px 18px",
              borderRadius: "2px",
              cursor: "pointer",
              background: "rgba(201,169,110,0.1)",
              border: "0.5px solid var(--gold)",
              color: "var(--gold)",
              transition: "all 0.2s",
            }}
          >
            + ADD COUPON
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="dashboard-cards" style={{ marginBottom: "24px" }}>
        <div className="dash-card green">
          <span className="card-label">ACTIVE</span>
          <h3 className="card-value">{active}</h3>
          <p className="trend up">▲ Live coupons</p>
        </div>
        <div className="dash-card blue">
          <span className="card-label">INACTIVE</span>
          <h3 className="card-value" style={{ color: "var(--blue)" }}>{inactive}</h3>
          <p className="trend" style={{ color: "var(--blue)" }}>⚠ Disabled</p>
        </div>
        <div className="dash-card red">
          <span className="card-label">EXPIRED</span>
          <h3 className="card-value">{expired}</h3>
          <p className="trend" style={{ color: "var(--red)" }}>✕ Expired</p>
        </div>
        <div className="dash-card gold">
          <span className="card-label">TOTAL USED</span>
          <h3 className="card-value">{totalUsed}</h3>
          <p className="trend up">▲ Times redeemed</p>
        </div>
      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <div style={{
          background: "var(--dark2)",
          border: "0.5px solid var(--border)",
          borderRadius: "4px",
          padding: "24px",
          marginBottom: "24px",
        }}>
          <h4 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "18px",
            color: "var(--gold)",
            marginBottom: "20px",
            letterSpacing: "0.5px",
          }}>
            {editId ? "EDIT COUPON" : "ADD NEW COUPON"}
          </h4>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            marginBottom: "16px"
          }}>
            <div>
              <label style={labelStyle}>COUPON CODE</label>
              <input
                style={inputStyle}
                name="code"
                value={form.code}
                onChange={handleFormChange}
                placeholder="e.g. SAVE20"
              />
            </div>
            <div>
              <label style={labelStyle}>DISCOUNT TYPE</label>
              <select
                style={{ ...inputStyle, cursor: "pointer" }}
                name="type"
                value={form.type}
                onChange={handleFormChange}
              >
                <option value="Percentage">Percentage (%)</option>
                <option value="Flat">Flat (₹)</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>
                DISCOUNT VALUE ({form.type === "Percentage" ? "%" : "₹"})
              </label>
              <input
                style={inputStyle}
                name="discount"
                type="number"
                value={form.discount}
                onChange={handleFormChange}
                placeholder={form.type === "Percentage" ? "e.g. 10" : "e.g. 500"}
              />
            </div>
            <div>
              <label style={labelStyle}>MIN ORDER AMOUNT (₹)</label>
              <input
                style={inputStyle}
                name="minOrder"
                type="number"
                value={form.minOrder}
                onChange={handleFormChange}
                placeholder="e.g. 2000"
              />
            </div>
            <div>
              <label style={labelStyle}>EXPIRY DATE</label>
              <input
                style={inputStyle}
                name="expiry"
                type="date"
                value={form.expiry}
                onChange={handleFormChange}
              />
            </div>
            <div>
              <label style={labelStyle}>STATUS</label>
              <select
                style={{ ...inputStyle, cursor: "pointer" }}
                name="status"
                value={form.status}
                onChange={handleFormChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={handleSubmit}
              style={{
                fontFamily: "Jost, sans-serif",
                fontSize: "10px",
                letterSpacing: "2px",
                padding: "10px 24px",
                borderRadius: "2px",
                cursor: "pointer",
                background: "rgba(201,169,110,0.1)",
                border: "0.5px solid var(--gold)",
                color: "var(--gold)",
              }}
            >
              {editId ? "UPDATE COUPON" : "SAVE COUPON"}
            </button>
            <button
              onClick={() => { setShowForm(false); setForm(emptyForm); setEditId(null); }}
              style={{
                fontFamily: "Jost, sans-serif",
                fontSize: "10px",
                letterSpacing: "2px",
                padding: "10px 24px",
                borderRadius: "2px",
                cursor: "pointer",
                background: "transparent",
                border: "0.5px solid var(--border)",
                color: "var(--muted)",
              }}
            >
              CANCEL
            </button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="ap-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th>CODE</th>
              <th>TYPE</th>
              <th>DISCOUNT</th>
              <th>MIN ORDER</th>
              <th>EXPIRY</th>
              <th>USED</th>
              <th>STATUS</th>
              <th style={{ textAlign: "right" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="ap-empty">NO COUPONS FOUND</td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.id} className="ap-row">
                  <td>
                    <span style={{
                      fontFamily: "Cormorant Garamond, serif",
                      fontSize: "15px",
                      color: "var(--gold)",
                      letterSpacing: "1px",
                      fontWeight: "600",
                    }}>
                      {c.code}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: "12px", color: "var(--muted)", letterSpacing: "0.5px" }}>
                      {c.type}
                    </span>
                  </td>
                  <td>
                    <span className="ap-price">
                      {c.type === "Percentage" ? `${c.discount}%` : `₹${c.discount}`}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: "13px", color: "var(--text)" }}>
                      ₹{c.minOrder.toLocaleString("en-IN")}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {new Date(c.expiry).toLocaleDateString("en-IN", {
                        day: "2-digit", month: "short", year: "numeric"
                      })}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: "13px", color: "var(--text)" }}>
                      {c.usedCount}x
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${
                      c.status === "Active"
                        ? "badge-delivered"
                        : c.status === "Expired"
                        ? "badge-pending"
                        : "badge-processing"
                    }`}>
                      {c.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div className="ap-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEdit(c)}
                      >
                        EDIT
                      </button>
                      <button
                        onClick={() => handleToggle(c.id)}
                        style={{
                          fontFamily: "Jost, sans-serif",
                          fontSize: "9px",
                          letterSpacing: "2px",
                          padding: "6px 14px",
                          borderRadius: "2px",
                          cursor: "pointer",
                          background: "transparent",
                          border: `0.5px solid ${c.status === "Active" ? "rgba(91,141,239,0.4)" : "rgba(92,184,122,0.4)"}`,
                          color: c.status === "Active" ? "var(--blue)" : "var(--green)",
                          transition: "all 0.2s",
                        }}
                      >
                        {c.status === "Active" ? "DISABLE" : "ENABLE"}
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(c.id)}
                      >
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
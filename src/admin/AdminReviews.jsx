import { useState } from "react";
import "./AdminProduct.css";

const initialReviews = [
  {
    id: 1,
    customer: "Priya Sharma",
    product: "VALENTINO",
    rating: 5,
    comment: "Absolutely love this fragrance! Long lasting and very elegant.",
    date: "01 May 2026",
    status: "Pending",
  },
  {
    id: 2,
    customer: "Rahul Mehta",
    product: "BLEU CHANEL",
    rating: 4,
    comment: "Great scent, very refreshing. Will buy again.",
    date: "30 Apr 2026",
    status: "Approved",
  },
  {
    id: 3,
    customer: "Sneha Kapoor",
    product: "TOM FORD",
    rating: 2,
    comment: "Not what I expected. The smell fades too quickly.",
    date: "29 Apr 2026",
    status: "Pending",
  },
  {
    id: 4,
    customer: "Arjun Patel",
    product: "SAUVAGE DIOR",
    rating: 5,
    comment: "Best perfume I have ever used. Highly recommended!",
    date: "28 Apr 2026",
    status: "Approved",
  },
  {
    id: 5,
    customer: "Meera Singh",
    product: "JAGUAR",
    rating: 3,
    comment: "Average fragrance. Expected better for this price.",
    date: "27 Apr 2026",
    status: "Rejected",
  },
  {
    id: 6,
    customer: "Vikram Joshi",
    product: "COCO",
    rating: 4,
    comment: "Very pleasant smell. Perfect for daily use.",
    date: "26 Apr 2026",
    status: "Pending",
  },
  {
    id: 7,
    customer: "Anjali Rao",
    product: "BELLAVITA",
    rating: 5,
    comment: "Wonderful fragrance! Got so many compliments.",
    date: "25 Apr 2026",
    status: "Approved",
  },
  {
    id: 8,
    customer: "Karan Malhotra",
    product: "JANAN",
    rating: 1,
    comment: "Fake product. Not original at all. Very disappointed.",
    date: "24 Apr 2026",
    status: "Rejected",
  },
];

const Stars = ({ rating }) => {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: "13px",
            color: star <= rating ? "#C9A96E" : "#2a2a2a",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default function AdminReviews() {
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = reviews
    .filter(
      (r) =>
        r.customer.toLowerCase().includes(search.toLowerCase()) ||
        r.product.toLowerCase().includes(search.toLowerCase())
    )
    .filter((r) => filter === "all" || r.status === filter);

  const handleApprove = (id) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Approved" } : r))
    );
  };

  const handleReject = (id) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Rejected" } : r))
    );
  };

  const handleDelete = (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const approved = reviews.filter((r) => r.status === "Approved").length;
  const pending = reviews.filter((r) => r.status === "Pending").length;
  const rejected = reviews.filter((r) => r.status === "Rejected").length;
  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <div className="ap-wrapper">
      {/* HEADER */}
      <div className="ap-header">
        <div>
          <h2 className="ap-title">Reviews</h2>
          <p className="ap-sub">CUSTOMER REVIEWS — {reviews.length} TOTAL</p>
        </div>
        <div className="ap-controls">
          <input
            className="ap-search"
            type="text"
            placeholder="Search by customer, product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="ap-sort"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Reviews</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="dashboard-cards" style={{ marginBottom: "24px" }}>
        <div className="dash-card gold">
          <span className="card-label">AVG RATING</span>
          <h3 className="card-value">⭐ {avgRating}</h3>
          <p className="trend up">▲ Out of 5.0</p>
        </div>
        <div className="dash-card green">
          <span className="card-label">APPROVED</span>
          <h3 className="card-value">{approved}</h3>
          <p className="trend up">▲ Published reviews</p>
        </div>
        <div className="dash-card blue">
          <span className="card-label">PENDING</span>
          <h3 className="card-value" style={{ color: "var(--blue)" }}>{pending}</h3>
          <p className="trend" style={{ color: "var(--blue)" }}>⚠ Needs review</p>
        </div>
        <div className="dash-card red">
          <span className="card-label">REJECTED</span>
          <h3 className="card-value">{rejected}</h3>
          <p className="trend" style={{ color: "var(--red)" }}>✕ Not published</p>
        </div>
      </div>

      {/* REVIEWS TABLE */}
      <div className="ap-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th>CUSTOMER</th>
              <th>PRODUCT</th>
              <th>RATING</th>
              <th>COMMENT</th>
              <th>DATE</th>
              <th>STATUS</th>
              <th style={{ textAlign: "right" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="ap-empty">
                  NO REVIEWS FOUND
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id} className="ap-row">
                  <td>
                    <span className="ap-name">{r.customer}</span>
                  </td>
                  <td>
                    <span style={{
                      fontSize: "12px",
                      color: "var(--gold)",
                      letterSpacing: "0.5px"
                    }}>
                      {r.product}
                    </span>
                  </td>
                  <td>
                    <Stars rating={r.rating} />
                  </td>
                  <td>
                    <span style={{
                      fontSize: "12px",
                      color: "var(--muted)",
                      display: "block",
                      maxWidth: "250px",
                      lineHeight: "1.5",
                    }}>
                      {r.comment}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {r.date}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${
                      r.status === "Approved"
                        ? "badge-delivered"
                        : r.status === "Rejected"
                        ? "badge-pending"
                        : "badge-processing"
                    }`}>
                      {r.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div className="ap-actions">
                      {r.status !== "Approved" && (
                        <button
                          className="btn-edit"
                          onClick={() => handleApprove(r.id)}
                        >
                          APPROVE
                        </button>
                      )}
                      {r.status !== "Rejected" && (
                        <button
                          className="btn-delete"
                          onClick={() => handleReject(r.id)}
                        >
                          REJECT
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(r.id)}
                        style={{
                          fontFamily: "Jost, sans-serif",
                          fontSize: "9px",
                          letterSpacing: "2px",
                          padding: "6px 14px",
                          borderRadius: "2px",
                          cursor: "pointer",
                          background: "transparent",
                          border: "0.5px solid rgba(122,112,96,0.4)",
                          color: "var(--muted)",
                          transition: "all 0.2s",
                        }}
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
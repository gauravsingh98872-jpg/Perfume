import { useState } from "react";
import "./AdminProduct.css";

import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";
import img7 from "../assets/7.jpg";
import img8 from "../assets/8.jpg";

const initialInventory = [
  { id: 1, name: "VALENTINO", price: 2499, image: img1, stock: 15 },
  { id: 2, name: "BLEU CHANEL", price: 3199, image: img2, stock: 4 },
  { id: 3, name: "JAGUAR", price: 2899, image: img3, stock: 0 },
  { id: 4, name: "TOM FORD", price: 4899, image: img4, stock: 8 },
  { id: 5, name: "JANAN", price: 4899, image: img5, stock: 2 },
  { id: 6, name: "COCO", price: 4899, image: img6, stock: 20 },
  { id: 7, name: "SAUVAGE DIOR", price: 4899, image: img7, stock: 0 },
  { id: 8, name: "BELLAVITA", price: 4899, image: img8, stock: 6 },
];

const getStockStatus = (stock) => {
  if (stock === 0) return { label: "OUT OF STOCK", class: "badge-pending" };
  if (stock <= 5) return { label: "LOW STOCK", class: "badge-processing" };
  return { label: "IN STOCK", class: "badge-delivered" };
};

export default function AdminInventory() {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);
  const [editVal, setEditVal] = useState("");

  const filtered = inventory
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => {
      if (filter === "out") return p.stock === 0;
      if (filter === "low") return p.stock > 0 && p.stock <= 5;
      if (filter === "in") return p.stock > 5;
      return true;
    });

  const handleEdit = (id, currentStock) => {
    setEditId(id);
    setEditVal(currentStock);
  };

  const handleSave = (id) => {
    const newStock = parseInt(editVal);
    if (isNaN(newStock) || newStock < 0) return;
    setInventory((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: newStock } : p))
    );
    setEditId(null);
  };

  const handleMarkOutOfStock = (id) => {
    setInventory((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: 0 } : p))
    );
  };

  const outOfStock = inventory.filter((p) => p.stock === 0).length;
  const lowStock = inventory.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const inStock = inventory.filter((p) => p.stock > 5).length;

  return (
    <div className="ap-wrapper">
      {/* HEADER */}
      <div className="ap-header">
        <div>
          <h2 className="ap-title">Inventory</h2>
          <p className="ap-sub">STOCK MANAGEMENT — {inventory.length} PRODUCTS</p>
        </div>
        <div className="ap-controls">
          <input
            className="ap-search"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="ap-sort"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Products</option>
            <option value="in">In Stock</option>
            <option value="low">Low Stock</option>
            <option value="out">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="dashboard-cards" style={{ marginBottom: "24px" }}>
        <div className="dash-card green">
          <span className="card-label">IN STOCK</span>
          <h3 className="card-value">{inStock}</h3>
          <p className="trend up">▲ Products available</p>
        </div>
        <div className="dash-card blue">
          <span className="card-label">LOW STOCK</span>
          <h3 className="card-value" style={{ color: "var(--blue)" }}>{lowStock}</h3>
          <p className="trend" style={{ color: "var(--blue)" }}>⚠ Reorder soon</p>
        </div>
        <div className="dash-card red">
          <span className="card-label">OUT OF STOCK</span>
          <h3 className="card-value">{outOfStock}</h3>
          <p className="trend" style={{ color: "var(--red)" }}>✕ Needs restock</p>
        </div>
        <div className="dash-card gold">
          <span className="card-label">TOTAL PRODUCTS</span>
          <h3 className="card-value">{inventory.length}</h3>
          <p className="trend up">▲ All products</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="ap-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th className="col-img">IMAGE</th>
              <th className="col-name">PRODUCT NAME</th>
              <th>PRICE</th>
              <th>STOCK QTY</th>
              <th>STATUS</th>
              <th style={{ textAlign: "right" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="ap-empty">NO PRODUCTS FOUND</td>
              </tr>
            ) : (
              filtered.map((p) => {
                const status = getStockStatus(p.stock);
                return (
                  <tr key={p.id} className="ap-row">
                    <td>
                      <div className="ap-img-wrap">
                        <img className="ap-img" src={p.image} alt={p.name} />
                      </div>
                    </td>
                    <td>
                      <span className="ap-name">{p.name}</span>
                    </td>
                    <td>
                      <span className="ap-price">₹{p.price.toLocaleString("en-IN")}</span>
                    </td>
                    <td>
                      {editId === p.id ? (
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <input
                            type="number"
                            value={editVal}
                            onChange={(e) => setEditVal(e.target.value)}
                            style={{
                              width: "70px",
                              background: "var(--dark3)",
                              border: "0.5px solid var(--gold)",
                              color: "var(--text)",
                              padding: "4px 8px",
                              borderRadius: "2px",
                              fontSize: "13px",
                              outline: "none",
                            }}
                          />
                          <button
                            onClick={() => handleSave(p.id)}
                            style={{
                              background: "rgba(92,184,122,0.15)",
                              border: "0.5px solid var(--green)",
                              color: "var(--green)",
                              padding: "4px 10px",
                              borderRadius: "2px",
                              cursor: "pointer",
                              fontSize: "10px",
                              letterSpacing: "1px",
                            }}
                          >
                            SAVE
                          </button>
                        </div>
                      ) : (
                        <span style={{
                          fontSize: "15px",
                          fontWeight: "500",
                          color: p.stock === 0 ? "var(--red)" : p.stock <= 5 ? "var(--blue)" : "var(--text)",
                          letterSpacing: "0.5px"
                        }}>
                          {p.stock} units
                        </span>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${status.class}`}>{status.label}</span>
                    </td>
                    <td>
                      <div className="ap-actions">
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(p.id, p.stock)}
                        >
                          EDIT QTY
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleMarkOutOfStock(p.id)}
                        >
                          OUT OF STOCK
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
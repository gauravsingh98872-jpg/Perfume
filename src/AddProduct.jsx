import { useState } from "react";
import AdminLayout from "../admin/AdminLayout";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    originalPrice: "",
    description: "",
    category: "Men",
    stock: "",
    featured: false,
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return setMessage("Please upload a product image.");

    setLoading(true);
    setMessage("");

    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    data.append("image", image);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });

      const result = await res.json();
      if (res.ok) {
        setMessage("✅ Product added successfully!");
        setFormData({
          name: "",
          brand: "",
          price: "",
          originalPrice: "",
          description: "",
          category: "Men",
          stock: "",
          featured: false,
        });
        setImage(null);
        e.target.reset();
      } else {
        setMessage(`❌ Error: ${result.message}`);
      }
    } catch (err) {
      setMessage("❌ Server error. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "2rem" }}>
        <h2 style={{ marginBottom: "1.5rem" }}>Add New Perfume</h2>

        {message && (
          <p style={{ marginBottom: "1rem", color: message.startsWith("✅") ? "green" : "red" }}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label>Product Name *</label>
            <input name="name" value={formData.name} onChange={handleChange} required
              style={inputStyle} placeholder="e.g. Bleu de Chanel" />
          </div>

          <div>
            <label>Brand *</label>
            <input name="brand" value={formData.brand} onChange={handleChange} required
              style={inputStyle} placeholder="e.g. Chanel" />
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <label>Price (₹) *</label>
              <input name="price" type="number" value={formData.price} onChange={handleChange} required
                style={inputStyle} placeholder="e.g. 3199" />
            </div>
            <div style={{ flex: 1 }}>
              <label>Original Price (₹)</label>
              <input name="originalPrice" type="number" value={formData.originalPrice} onChange={handleChange}
                style={inputStyle} placeholder="e.g. 3999" />
            </div>
          </div>

          <div>
            <label>Description *</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required
              rows={3} style={{ ...inputStyle, resize: "vertical" }}
              placeholder="Describe the fragrance..." />
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} style={inputStyle}>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label>Stock *</label>
              <input name="stock" type="number" value={formData.stock} onChange={handleChange} required
                style={inputStyle} placeholder="e.g. 10" />
            </div>
          </div>

          <div>
            <label>Product Image *</label>
            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])}
              style={{ ...inputStyle, padding: "0.4rem" }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input type="checkbox" name="featured" id="featured"
              checked={formData.featured} onChange={handleChange} />
            <label htmlFor="featured">Mark as Featured</label>
          </div>

          <button type="submit" disabled={loading}
            style={{ padding: "0.75rem", background: "#8B6914", color: "#fff",
              border: "none", borderRadius: 6, cursor: "pointer", fontSize: "1rem" }}>
            {loading ? "Adding..." : "Add Product"}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.6rem 0.8rem",
  marginTop: "0.3rem",
  borderRadius: 6,
  border: "1px solid #444",
  background: "#1a1a1a",
  color: "#fff",
  fontSize: "0.95rem",
  boxSizing: "border-box",
};
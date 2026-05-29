

// // import { useState } from "react";
// // import "../styling/admin/addproduct.css";

// // export default function AddProduct() {
// //   const [product, setProduct] = useState({
// //     name: "",
// //     price: "",
// //     image: null,   // changed to null
// //     category: "",
// //   });

// //   const handleImageChange = (e) => {
// //     setProduct({ ...product, image: e.target.files[0] });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();

// //     console.log("Product Data:", product);
// //     alert("Product Added (Image stored locally only)");
// //   };

// //   return (
// //     <div className="add-product">
// //       <h2>Add New Product</h2>

// //       <form onSubmit={handleSubmit} className="admin-form">

// //         <input
// //           placeholder="Product Name"
// //           value={product.name}
// //           onChange={(e) =>
// //             setProduct({ ...product, name: e.target.value })
// //           }
// //         />

// //         <input
// //           placeholder="Price"
// //           type="number"
// //           value={product.price}
// //           onChange={(e) =>
// //             setProduct({ ...product, price: e.target.value })
// //           }
// //         />

// //         {/* ✅ Image Upload Section */}
// //         <input
// //           type="file"
// //           accept="image/*"
// //           onChange={handleImageChange}
// //         />

// //         <select
// //           value={product.category}
// //           onChange={(e) =>
// //             setProduct({ ...product, category: e.target.value })
// //           }
// //         >
// //           <option value="">Select Category</option>
// //           <option value="men">Men</option>
// //           <option value="women">Women</option>
// //         </select>

// //         <button type="submit">Add Product</button>
// //       </form>
// //     </div>
// //   );
// // }


import { useState } from "react";
import "../styling/admin/addproduct.css";

export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    price: "",
    originalPrice: "",
    description: "",
    category: "",
    stock: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setMessage("❌ Please upload a product image.");
      return;
    }

    setLoading(true);
    setMessage("");

    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("brand", product.brand);
    formData.append("price", product.price);
    formData.append("originalPrice", product.originalPrice);
    formData.append("description", product.description);
    formData.append("category", product.category);
    formData.append("stock", product.stock);
    formData.append("image", image);

    try {
      // ✅ "perfume_user" key se user object lo, usse token nikalo
      const stored = localStorage.getItem("perfume_user");
      const token = stored ? JSON.parse(stored).token : null;

      if (!token) {
        setMessage("❌ Admin login nahi hai. Pehle login karo.");
        setLoading(false);
        return;
      }

      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Product Added Successfully!");
        setProduct({
          name: "",
          brand: "",
          price: "",
          originalPrice: "",
          description: "",
          category: "",
          stock: "",
        });
        setImage(null);
        document.querySelector('input[type="file"]').value = "";
      } else {
        setMessage(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      setMessage("❌ Server error. Check if backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      <div className="form-card">
        <h2>Add New Perfume</h2>

        {message && (
          <p style={{ color: message.startsWith("✅") ? "lightgreen" : "salmon", marginBottom: "1rem" }}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="admin-form">

          <div className="form-group">
            <label>Product Name *</label>
            <input
              placeholder="Enter perfume name"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Brand *</label>
            <input
              placeholder="e.g. Chanel, Dior, Tom Ford"
              value={product.brand}
              onChange={(e) => setProduct({ ...product, brand: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Price (₹) *</label>
            <input
              type="number"
              placeholder="Enter price"
              value={product.price}
              onChange={(e) => setProduct({ ...product, price: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Original Price (₹)</label>
            <input
              type="number"
              placeholder="MRP / Crossed price (optional)"
              value={product.originalPrice}
              onChange={(e) => setProduct({ ...product, originalPrice: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              placeholder="Describe the fragrance notes..."
              value={product.description}
              onChange={(e) => setProduct({ ...product, description: e.target.value })}
              rows={3}
              required
              style={{ resize: "vertical" }}
            />
          </div>

          <div className="form-group">
            <label>Stock *</label>
            <input
              type="number"
              placeholder="Available quantity"
              value={product.stock}
              onChange={(e) => setProduct({ ...product, stock: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Upload Image *</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              value={product.category}
              onChange={(e) => setProduct({ ...product, category: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Unisex">Unisex</option>
            </select>
          </div>

          <button type="submit" className="gold-btn" disabled={loading}>
            {loading ? "Adding..." : "Add Product"}
          </button>

        </form>
      </div>
    </div>
  );
}
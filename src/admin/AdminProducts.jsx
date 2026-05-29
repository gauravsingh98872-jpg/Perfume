//import products from "../../src/data/products";
//import "../styling/admin/adminProd.css";

//export default function AdminProducts() {
 // return (
    //<div className="admin-products-wrapper">

      //<h2 className="admin-title">All Products</h2>

      //<div className="admin-products-card">

       // <table className="admin-table">

         // <thead>
           // <tr>
           //   <th className="image-col">Image</th>
             // <th className="name-col">Name</th>
             // <th className="price-col">Price</th>
           // </tr>
          //</thead>

          //<tbody>
           // {products.map((item) => (
             // <tr key={item.id}>
               // <td className="image-cell">
                //  <img src={item.image} alt={item.name} />
                //</td>

                //<td className="name-cell">{item.name}</td>

               // <td className="price-cell">₹{item.price}</td>
             // </tr>
           // ))}
         // </tbody>

       // </table>

     // </div>

    //</div>
  //);
//
import { useState } from "react";
import products from "../data/products";
import "./AdminProduct.css";

export default function AdminProducts() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filtered = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="ap-wrapper">
      {/* HEADER */}
      <div className="ap-header">
        <div>
          <h2 className="ap-title">Manage Products</h2>
          <p className="ap-sub">ALL PRODUCTS — {filtered.length} ITEMS</p>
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
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name">Name: A → Z</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="ap-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th className="col-img">IMAGE</th>
              <th className="col-name">NAME</th>
              <th className="col-price">PRICE</th>
              <th className="col-action">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="ap-empty">
                  NO PRODUCTS FOUND
                </td>
              </tr>
            ) : (
              filtered.map((p, i) => (
                <tr className="ap-row" key={p.id || i}>
                  <td>
                    <div className="ap-img-wrap">
                      <img
                        className="ap-img"
                        src={p.image}
                        alt={p.name}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    </div>
                  </td>
                  <td>
                    <span className="ap-rank">#{i + 1}</span>
                    <span className="ap-name">{p.name}</span>
                  </td>
                  <td>
                    <span className="ap-price">₹{p.price?.toLocaleString("en-IN")}</span>
                  </td>
                  <td>
                    <div className="ap-actions">
                      <button className="btn-edit">EDIT</button>
                      <button className="btn-delete">DELETE</button>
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
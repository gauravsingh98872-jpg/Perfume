
import { useState } from "react";
import products from "../data/products";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useSearch } from "../context/SearchContext"; // ✅ Added
import "../../src/styling/user/home.css";

export default function Home() {
  const { wishlistItems = [], addToWishlist, removeFromWishlist } = useWishlist();
  const { search } = useSearch(); // ✅ Get search value

  const [sortOption, setSortOption] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const filteredProducts = products
    // 🔎 Search Filter
    .filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
    // 📂 Category Filter
    .filter((item) =>
      filterCategory ? item.category === filterCategory : true
    )
    // 💰 Sorting
    .sort((a, b) => {
      if (sortOption === "low") return a.price - b.price;
      if (sortOption === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="container">
      <h1>Featured Perfumes</h1>

      {/* <div className="controls">
        <select onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
        </select>

        <select onChange={(e) => setSortOption(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div> */}

      <div className="grid">
        {filteredProducts.map((item) => {
          const isWishlisted = wishlistItems.some(
            (w) => w.id === item.id
          );

          return (
            <div key={item.id} className="card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button
                className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
                onClick={() =>
                  isWishlisted
                    ? removeFromWishlist(item.id)
                    : addToWishlist(item)
                }
              >
                ❤️
              </button>

              <Link to={`/product/${item.id}`}>View</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

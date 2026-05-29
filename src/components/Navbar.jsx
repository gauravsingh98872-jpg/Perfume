// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaSearch, FaUserCircle } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useSearch } from "../context/SearchContext";
import { useAuth } from "../context/AuthContext";
import "../styling/user/navbar.css";

export default function Navbar() {
  const { cartItems = [] } = useCart();
  const { wishlistItems = [] } = useWishlist();
  const { search, setSearch } = useSearch();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [animateCart, setAnimateCart] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const totalCart = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalWishlist = wishlistItems.length;

  useEffect(() => {
    const handleCartUpdate = () => {
      setAnimateCart(true);
      setTimeout(() => setAnimateCart(false), 600);
    };
    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">LUXE SCENT</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* Agar logged in nahi hai toh Login/Register dikhao */}
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          /* Logged in user menu */
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              style={{
                background: "none",
                border: "none",
                color: "#b48a56",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                padding: "4px 8px",
              }}
            >
              <FaUserCircle size={18} />
              {user.name?.split(" ")[0]}
            </button>

            {showUserMenu && (
              <div style={{
                position: "absolute",
                top: "110%",
                right: 0,
                background: "#1a1a1a",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                minWidth: "160px",
                zIndex: 999,
                boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                overflow: "hidden",
              }}>
                {/* Admin Panel link - sirf admin ko dikhega */}
                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    onClick={() => setShowUserMenu(false)}
                    style={{
                      display: "block",
                      padding: "12px 16px",
                      color: "#f0c060",
                      textDecoration: "none",
                      fontSize: "13px",
                      borderBottom: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(240,192,96,0.05)",
                    }}
                  >
                    ⚙️ Admin Panel
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "12px 16px",
                    background: "none",
                    border: "none",
                    color: "#ff6b6b",
                    textAlign: "left",
                    cursor: "pointer",
                    fontSize: "13px",
                  }}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        )}

        {/* Search */}
        <div className="search-container">
          <FaSearch
            className="search-icon"
            onClick={() => setShowSearch(!showSearch)}
          />
          <input
            type="text"
            placeholder="Search perfumes..."
            className={`search-input ${showSearch ? "active" : ""}`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Wishlist */}
        <Link to="/wishlist" className="wishlist-icon">
          <FaHeart />
          {totalWishlist > 0 && <span className="wishlist-count">{totalWishlist}</span>}
        </Link>

        {/* Cart */}
        <Link to="/cart" className={`cart-icon ${animateCart ? "cart-bounce" : ""}`}>
          <FaShoppingCart />
          {totalCart > 0 && <span className="cart-count">{totalCart}</span>}
        </Link>
      </div>
    </nav>
  );
}
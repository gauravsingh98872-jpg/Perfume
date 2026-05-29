import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext"; // ✅ ADD THIS

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToWishlist } = useWishlist(); // ✅ ADD THIS

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      {/* ❤️ WISHLIST BUTTON */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // prevent navigation
          addToWishlist(product);
        }}
      >
        ❤️
      </button>
    </div>
  );
}
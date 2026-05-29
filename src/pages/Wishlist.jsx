// import { useWishlist } from "../context/WishlistContext";
// import { useCart } from "../context/CartContext";
// import { Link } from "react-router-dom";
// import "../styling/user/wishlist.css";

// export default function Wishlist() {
//   const { wishlistItems = [], removeFromWishlist } = useWishlist();
//   const { addToCart } = useCart();

//   const handleMoveToCart = (item) => {
//     addToCart(item);
//     removeFromWishlist(item.id);
//   };

//   return (
//     <div className="wishlist-container">
//       <h1 className="wishlist-title">Your Wishlist</h1>

//       {wishlistItems.length === 0 ? (
//         <div className="empty-wishlist">
//           <p>No items in wishlist 💔</p>
//           <Link to="/" className="shop-btn">
//             Continue Shopping
//           </Link>
//         </div>
//       ) : (
//         <div className="wishlist-grid">
//           {wishlistItems.map((item) => (
//             <div key={item.id} className="wishlist-card">
//               <img src={item.image} alt={item.name} />
//               <h3>{item.name}</h3>
//               <p>₹{item.price}</p>

//               <div className="wishlist-actions">
//                 <Link to={`/product/${item.id}`} className="view-btn">
//                   View
//                 </Link>

//                 {/* Move to Cart */}
//                 <button
//                   className="cart-btn"
//                   onClick={() => handleMoveToCart(item)}
//                 >
//                   Move to Cart
//                 </button>

//                 <button
//                   className="remove-btn"
//                   onClick={() => removeFromWishlist(item.id)}
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styling/user/wishlist.css";

export default function Wishlist() {
  const { wishlistItems = [], removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  return (
    <div className="wishlist-container">
      <h1 className="wishlist-title">Your Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <p>No items in wishlist 💔</p>
          <Link to="/" className="shop-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-card" role="listitem">
              <img src={item.image} alt={item.name} loading="lazy" />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <div className="wishlist-actions">
                <Link to={`/product/${item.id}`} className="view-btn" aria-label={`View details for ${item.name}`}>
                  View
                </Link>

                <button
                  className="cart-btn"
                  onClick={() => handleMoveToCart(item)}
                  aria-label={`Move ${item.name} to cart`}
                >
                  Move to Cart
                </button>

                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(item.id)}
                  aria-label={`Remove ${item.name} from wishlist`}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
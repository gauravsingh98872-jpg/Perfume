import { useCart } from "../context/CartContext";
import { useState } from "react";
import "../styling/user/cart.css";

export default function Cart() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, totalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(true);

  const handlePayment = () => {
    alert("Payment Integration Coming Next 🔥");
  };

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={() => setIsOpen(false)}></div>}

      <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button onClick={() => setIsOpen(false)}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-text">Your cart is empty</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>

                    <div className="qty-controls">
                      <button onClick={() => decreaseQty(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>

                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <h3>Total: ₹{totalPrice}</h3>
              <button className="checkout-btn" onClick={handlePayment}>
                Proceed to Payment
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
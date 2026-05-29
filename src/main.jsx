// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";
// import { CartProvider } from "./context/CartContext";
// import { WishlistProvider } from "./context/WishlistContext"; // ✅ FIXED IMPORT

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <CartProvider>
//       <WishlistProvider>
//         <App />
//       </WishlistProvider>
//     </CartProvider>
//   </StrictMode>
// );

// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "../src/index.css";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { SearchProvider } from "./context/SearchContext";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <SearchProvider>
      <CartProvider>
        <WishlistProvider>
          <App />
        </WishlistProvider>
      </CartProvider>
    </SearchProvider>
  </AuthProvider>
);

// src/App.jsx
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

import AddProducts from "./admin/AddProducts";
import AdminDashboard from "./admin/AdminDashboard";
import AdminProducts from "./admin/AdminProducts";
import AdminLayout from "./admin/AdminLayout";
import "./admin/AdminDassboard.css";
import "./admin/AdminProduct.css";
import AdminInventory from "./admin/AdminInventory";
import AdminReviews from "./admin/AdminReviews";
import AdminCoupons from "./admin/AdminCoupons";
import AdminSettings from "./admin/AdminSettings";
import AdminOrders from "./admin/AdminOrders";
import AdminUsers from "./admin/AdminUsers";




/* ===== Layout Component ===== */
function Layout({ children }) {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}

      {children}

      {!isAdminPage && <Footer />}
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader loading={loading} />

      {!loading && (
        <BrowserRouter>
          <Layout>
            <Routes>
              {/* USER ROUTES */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />

              {/* ADMIN ROUTES */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="add-product" element={<AddProducts />} />
                <Route path="manage-products" element={<AdminProducts />} />
                <Route path="inventory" element={<AdminInventory />} />
                <Route path="reviews" element={<AdminReviews />} />
                <Route path="coupons" element={<AdminCoupons />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="users" element={<AdminUsers />} />



              </Route>

              {/* 404 */}
              <Route
                path="*"
                element={
                  <h2 style={{ textAlign: "center", marginTop: "100px" }}>
                    404 Page Not Found
                  </h2>
                }
              />
            </Routes>
          </Layout>
        </BrowserRouter>
      )}
    </>
  );
}

export default App;
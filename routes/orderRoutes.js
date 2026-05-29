// routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Product = require("../models/Product");
const Coupon = require("../models/Coupon");
const Cart = require("../models/Cart");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// ── POST /api/orders ──────────────────────────
// User: place a new order
router.post("/", protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, couponCode } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ message: "Order mein koi item nahi hai" });

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: `Product nahi mila: ${item.product}` });
      if (product.stock < item.quantity)
        return res.status(400).json({ message: `${product.name} ka stock kam hai` });

      totalAmount += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
      });

      // Reduce stock
      product.stock -= item.quantity;
      product.sold += item.quantity;
      await product.save();
    }

    // Apply coupon if provided
    let discountAmount = 0;
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
      if (coupon && new Date() < coupon.expiresAt && coupon.usedCount < coupon.maxUses && totalAmount >= coupon.minOrderAmount) {
        if (coupon.discountType === "percentage") {
          discountAmount = (totalAmount * coupon.discountValue) / 100;
        } else {
          discountAmount = coupon.discountValue;
        }
        coupon.usedCount += 1;
        await coupon.save();
      }
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || "COD",
      totalAmount: totalAmount - discountAmount,
      discountAmount,
      couponCode: couponCode || "",
    });

    // Clear user's cart after ordering
    await Cart.findOneAndDelete({ user: req.user._id });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/orders/my-orders ─────────────────
// User: get own orders
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.product", "name image")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/orders ───────────────────────────
// Admin: get all orders
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = {};
    if (status && status !== "all") query.status = status;

    let orders = await Order.find(query)
      .populate("user", "name email")
      .populate("items.product", "name")
      .sort({ createdAt: -1 });

    if (search) {
      orders = orders.filter(
        (o) =>
          o.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
          o._id.toString().includes(search)
      );
    }

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/orders/:id ───────────────────────
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product", "name image price");

    if (!order) return res.status(404).json({ message: "Order nahi mila" });

    // User can only see own orders; admin sees all
    if (req.user.role !== "admin" && order.user._id.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Access denied" });

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/orders/:id/status ────────────────
// Admin: update order status
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order nahi mila" });

    order.status = req.body.status;
    if (req.body.status === "Delivered") order.deliveredAt = new Date();
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/orders/:id ────────────────────
// Admin: delete order
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order nahi mila" });
    res.json({ message: "Order delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

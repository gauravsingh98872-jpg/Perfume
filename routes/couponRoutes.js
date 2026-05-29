// routes/couponRoutes.js
const express = require("express");
const router = express.Router();
const Coupon = require("../models/Coupon");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// ── GET /api/coupons ──────────────────────────
// Admin: get all coupons
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/coupons/validate ────────────────
// User: check if coupon is valid
router.post("/validate", protect, async (req, res) => {
  try {
    const { code, orderTotal } = req.body;

    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

    if (!coupon)
      return res.status(404).json({ message: "Coupon code galat hai ya expire ho gaya" });

    if (new Date() > coupon.expiresAt)
      return res.status(400).json({ message: "Coupon expire ho gaya hai" });

    if (coupon.usedCount >= coupon.maxUses)
      return res.status(400).json({ message: "Coupon ki limit khatam ho gayi hai" });

    if (orderTotal < coupon.minOrderAmount)
      return res.status(400).json({
        message: `Is coupon ke liye minimum order ₹${coupon.minOrderAmount} hona chahiye`,
      });

    const discount =
      coupon.discountType === "percentage"
        ? (orderTotal * coupon.discountValue) / 100
        : coupon.discountValue;

    res.json({ valid: true, discount, coupon });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/coupons ─────────────────────────
// Admin: create coupon
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { code, discountType, discountValue, minOrderAmount, maxUses, expiresAt } = req.body;

    const exists = await Coupon.findOne({ code: code.toUpperCase() });
    if (exists)
      return res.status(400).json({ message: "Yeh coupon code pehle se exist karta hai" });

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discountType,
      discountValue,
      minOrderAmount,
      maxUses,
      expiresAt,
    });

    res.status(201).json(coupon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/coupons/:id ──────────────────────
// Admin: update coupon
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!coupon) return res.status(404).json({ message: "Coupon nahi mila" });
    res.json(coupon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/coupons/:id ───────────────────
// Admin: delete coupon
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ message: "Coupon delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

// routes/wishlistRoutes.js
const express = require("express");
const router = express.Router();
const Wishlist = require("../models/Wishlist");
const { protect } = require("../middleware/authMiddleware");

// ── GET /api/wishlist ─────────────────────────
router.get("/", protect, async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate("products");
    if (!wishlist) return res.json({ products: [] });
    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/wishlist/toggle ─────────────────
// Add if not present, remove if already present
router.post("/toggle", protect, async (req, res) => {
  try {
    const { productId } = req.body;
    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [productId] });
      return res.json({ added: true, wishlist });
    }

    const alreadyAdded = wishlist.products.includes(productId);
    if (alreadyAdded) {
      wishlist.products = wishlist.products.filter((p) => p.toString() !== productId);
    } else {
      wishlist.products.push(productId);
    }

    await wishlist.save();
    const populated = await Wishlist.findById(wishlist._id).populate("products");
    res.json({ added: !alreadyAdded, wishlist: populated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

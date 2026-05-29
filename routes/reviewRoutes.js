// routes/reviewRoutes.js
const express = require("express");
const router = express.Router();
const Review = require("../models/Review");
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// ── GET /api/reviews/product/:productId ───────
// Public: get approved reviews for a product
router.get("/product/:productId", async (req, res) => {
  try {
    const reviews = await Review.find({
      product: req.params.productId,
      status: "Approved",
    }).populate("user", "name");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/reviews ──────────────────────────
// Admin: get all reviews
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "name email")
      .populate("product", "name")
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/reviews ─────────────────────────
// User: submit a review
router.post("/", protect, async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    const already = await Review.findOne({ product: productId, user: req.user._id });
    if (already)
      return res.status(400).json({ message: "Aap pehle hi is product ka review de chuke hain" });

    const review = await Review.create({
      product: productId,
      user: req.user._id,
      name: req.user.name,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/reviews/:id/status ───────────────
// Admin: approve / reject review
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id).populate("product");
    if (!review) return res.status(404).json({ message: "Review nahi mila" });

    review.status = req.body.status; // "Approved" | "Rejected"
    await review.save();

    // Recalculate product average rating
    if (req.body.status === "Approved") {
      const approvedReviews = await Review.find({ product: review.product._id, status: "Approved" });
      const avg = approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length;
      await Product.findByIdAndUpdate(review.product._id, {
        ratings: avg.toFixed(1),
        numReviews: approvedReviews.length,
      });
    }

    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/reviews/:id ───────────────────
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

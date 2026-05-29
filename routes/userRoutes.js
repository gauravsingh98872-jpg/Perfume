// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// ── GET /api/users ────────────────────────────
// Admin: get all users
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const { search, status } = req.query;
    let query = {};
    if (status && status !== "all") query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    const users = await User.find(query).select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/users/:id ────────────────────────
router.get("/:id", protect, adminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User nahi mila" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/users/:id/toggle-block ──────────
// Admin: block/unblock user
router.put("/:id/toggle-block", protect, adminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User nahi mila" });

    user.status = user.status === "Active" ? "Blocked" : "Active";
    await user.save();
    res.json({ message: `User ${user.status} kar diya gaya`, status: user.status });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/users/:id ─────────────────────
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// ── GET /api/products ─────────────────────────
// Public — get all products with search & filter
router.get("/", async (req, res) => {
  try {
    const { search, category, sort, minPrice, maxPrice } = req.query;

    let query = {};
    if (search) query.name = { $regex: search, $options: "i" };
    if (category && category !== "All") query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = {};
    if (sort === "price_asc") sortOption = { price: 1 };
    else if (sort === "price_desc") sortOption = { price: -1 };
    else if (sort === "newest") sortOption = { createdAt: -1 };
    else sortOption = { createdAt: -1 };

    const products = await Product.find(query).sort(sortOption);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/products/:id ─────────────────────
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/products ────────────────────────
// Admin: add new product with image upload
router.post("/", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const { name, brand, price, originalPrice, description, category, stock, featured } = req.body;
    if (!req.file) return res.status(400).json({ message: "Product image upload karo" });

    const product = await Product.create({
      name,
      brand,
      price: Number(price),
      originalPrice: Number(originalPrice) || undefined,
      description,
      category,
      stock: Number(stock) || 0,
      featured: featured === "true",
      image: req.file.filename,
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/products/:id ─────────────────────
// Admin: update product
router.put("/:id", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });

    const fields = ["name", "brand", "price", "originalPrice", "description", "category", "stock", "featured"];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) product[f] = req.body[f];
    });
    if (req.file) product.image = req.file.filename;

    const updated = await product.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/products/:id ──────────────────
// Admin: delete product
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });
    res.json({ message: "Product delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

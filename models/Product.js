// models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },          // for discount display
    description: { type: String, default: "" },
    category: {
      type: String,
      enum: ["Men", "Women", "Unisex"],
      default: "Unisex",
    },
    image: { type: String, required: true },  // image filename (served from /uploads)
    stock: { type: Number, default: 0 },
    sold: { type: Number, default: 0 },
    ratings: { type: Number, default: 0 },    // average rating
    numReviews: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);

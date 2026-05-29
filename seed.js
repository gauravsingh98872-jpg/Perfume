// seed.js — Initial data seeder
// Run: node seed.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

dotenv.config();

const User = require("./models/User");
const Product = require("./models/Product");
const Coupon = require("./models/Coupon");

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ MongoDB connected");

  // Clear old data
  await User.deleteMany();
  await Product.deleteMany();
  await Coupon.deleteMany();

  // ── Users ──────────────────────────────────
  await User.create([
    {
      name: "Admin User",
      email: "admin@perfume.com",
      password: "admin123",   // will be hashed by pre-save hook
      role: "admin",
      status: "Active",
    },
    {
      name: "Priya Sharma",
      email: "priya@gmail.com",
      password: "user123",
      role: "user",
      status: "Active",
    },
    {
      name: "Rahul Mehta",
      email: "rahul@gmail.com",
      password: "user123",
      role: "user",
      status: "Active",
    },
  ]);
  console.log("✅ Users seeded");

  // ── Products ───────────────────────────────
  // NOTE: image filenames refer to files placed in /uploads folder
  await Product.create([
    { name: "VALENTINO", brand: "Valentino", price: 2499, category: "Women", stock: 20, sold: 15, image: "1.jpg", description: "Elegant floral fragrance with notes of rose and jasmine." },
    { name: "BLEU CHANEL", brand: "Chanel", price: 3199, category: "Men", stock: 15, sold: 30, image: "2.jpg", description: "Fresh and clean with woody notes of cedar and sandalwood." },
    { name: "JAGUAR", brand: "Jaguar", price: 2899, category: "Men", stock: 25, sold: 10, image: "3.jpg", description: "Bold and masculine with hints of black pepper and amber." },
    { name: "TOM FORD", brand: "Tom Ford", price: 4899, category: "Unisex", stock: 10, sold: 22, image: "4.jpg", description: "Luxurious oud and leather, a statement fragrance." },
    { name: "JANAN", brand: "Lattafa", price: 4899, category: "Unisex", stock: 12, sold: 18, image: "5.jpg", description: "Oriental blend of musk, vanilla and warm spices." },
    { name: "COCO", brand: "Chanel", price: 4899, category: "Women", stock: 8, sold: 25, image: "6.jpg", description: "Timeless femininity — rose, jasmine and warm amber." },
    { name: "SAUVAGE DIOR", brand: "Dior", price: 4899, category: "Men", stock: 18, sold: 40, image: "7.jpg", description: "Raw, noble freshness with bergamot and ambroxan." },
    { name: "BELLAVITA", brand: "Bellavita", price: 4899, category: "Unisex", stock: 30, sold: 8, image: "8.jpg", description: "Sweet gourmand notes of caramel, vanilla and musk." },
  ]);
  console.log("✅ Products seeded");

  // ── Coupons ────────────────────────────────
  await Coupon.create([
    {
      code: "WELCOME10",
      discountType: "percentage",
      discountValue: 10,
      minOrderAmount: 1000,
      maxUses: 100,
      expiresAt: new Date("2027-12-31"),
    },
    {
      code: "FLAT500",
      discountType: "flat",
      discountValue: 500,
      minOrderAmount: 3000,
      maxUses: 50,
      expiresAt: new Date("2027-06-30"),
    },
  ]);
  console.log("✅ Coupons seeded");

  console.log("\n🎉 Seed complete!");
  console.log("Admin login → admin@perfume.com / admin123");
  process.exit();
};

seedData().catch((err) => {
  console.error(err);
  process.exit(1);
});

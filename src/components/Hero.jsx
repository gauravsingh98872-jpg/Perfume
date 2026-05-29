 import { motion } from "framer-motion";
 import "../styling/user/hero.css"

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Luxury In Every Drop</h1>
        <p>Discover timeless fragrances crafted for elegance.</p>
        <button>Explore Collection</button>
      </motion.div>
    </section>
  );
}

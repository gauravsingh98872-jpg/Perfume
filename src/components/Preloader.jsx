// src/components/Preloader.jsx
import { useEffect, useState } from "react";
import "../styling/user/preloader.css";

export default function Preloader({ loading }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    if (!loading) {
      setFade(true);
      const timer = setTimeout(() => setFade(false), 1000); // fade-out animation
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!loading && !fade) return null;

  return (
    <div className={`preloader ${fade ? "fade-out" : ""}`}>
      <div className="preloader-content">
        <h1 className="brand shimmer">LUXE SCENT</h1>
        <p className="tagline">Luxury Fragrance Collection</p>
        <div className="loader-line"></div>
      </div>
    </div>
  );
}
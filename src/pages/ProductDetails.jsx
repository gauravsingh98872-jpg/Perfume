
// import { useParams } from "react-router-dom";
// import { useState, useEffect } from "react";
// import products from "../data/products";
// import "../../src/styling/productDetails.css";

// export default function ProductDetails() {
//   const { id } = useParams();
//   const product = products.find((item) => item.id === parseInt(id));

//   const storageKey = `reviews_${id}`;

//   const [rating, setRating] = useState(0);
//   const [hover, setHover] = useState(null);
//   const [comment, setComment] = useState("");
//   const [username, setUsername] = useState("");
//   const [reviews, setReviews] = useState([]);

//   useEffect(() => {
//     const saved = localStorage.getItem(storageKey);
//     if (saved) setReviews(JSON.parse(saved));
//   }, [storageKey]);

//   useEffect(() => {
//     localStorage.setItem(storageKey, JSON.stringify(reviews));
//   }, [reviews, storageKey]);

//   if (!product) return <h2>Product Not Found</h2>;

//   const handleSubmit = () => {
//     if (!rating || !comment || !username) return;

//     const newReview = {
//       id: Date.now(),
//       username,
//       rating,
//       comment,
//       date: new Date().toLocaleDateString(),
//     };

//     setReviews([newReview, ...reviews]);
//     setRating(0);
//     setComment("");
//     setUsername("");
//   };

//   const average =
//     reviews.length > 0
//       ? (
//           reviews.reduce((acc, item) => acc + item.rating, 0) /
//           reviews.length
//         ).toFixed(1)
//       : 0;

//   const ratingCount = (star) =>
//     reviews.filter((r) => r.rating === star).length;

//   return (
//     <div className="premium-details">
//       <div className="top-section">
//         <img src={product.image} alt={product.name} />

//         <div className="info">
//           <h2>{product.name}</h2>
//           <p className="price">₹{product.price}</p>
//           <p>{product.description}</p>

//           {/* ⭐ Average Rating */}
//           <div className="average-box">
//             <h3>{average} / 5 ⭐</h3>
//             <p>{reviews.length} Reviews</p>

//             {[5,4,3,2,1].map((star) => (
//               <div key={star} className="rating-bar">
//                 <span>{star}★</span>
//                 <div className="bar">
//                   <div
//                     className="fill"
//                     style={{
//                       width: `${
//                         reviews.length
//                           ? (ratingCount(star) / reviews.length) * 100
//                           : 0
//                       }%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ⭐ Write Review */}
//       <div className="write-review">
//         <h3>Write a Review</h3>

//         <input
//           type="text"
//           placeholder="Your Name"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <div className="stars">
//           {[1,2,3,4,5].map((star) => (
//             <span
//               key={star}
//               className={star <= (hover || rating) ? "star active" : "star"}
//               onClick={() => setRating(star)}
//               onMouseEnter={() => setHover(star)}
//               onMouseLeave={() => setHover(null)}
//             >
//               ★
//             </span>
//           ))}
//         </div>

//         <textarea
//           placeholder="Share your experience..."
//           value={comment}
//           onChange={(e) => setComment(e.target.value)}
//         />

//         <button onClick={handleSubmit}>Submit Review</button>
//       </div>

//       {/* 🗨 Reviews List */}
//       <div className="reviews">
//         {reviews.map((r) => (
//           <div key={r.id} className="review-card">
//             <div className="review-top">
//               <h4>{r.username}</h4>
//               <span>{r.date}</span>
//             </div>
//             <div className="review-stars">
//               {"★".repeat(r.rating)}
//               {"☆".repeat(5 - r.rating)}
//             </div>
//             <p>{r.comment}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";   // ✅ Added
import products from "../data/products";
import "../../src/styling/user/productDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === parseInt(id));

  const { addToCart } = useCart();   // ✅ Added

  const storageKey = `reviews_${id}`;

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [comment, setComment] = useState("");
  const [username, setUsername] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setReviews(JSON.parse(saved));
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  }, [reviews, storageKey]);

  if (!product) return <h2>Product Not Found</h2>;

  const handleSubmit = () => {
    if (!rating || !comment || !username) return;

    const newReview = {
      id: Date.now(),
      username,
      rating,
      comment,
      date: new Date().toLocaleDateString(),
    };

    setReviews([newReview, ...reviews]);
    setRating(0);
    setComment("");
    setUsername("");
  };

  const average =
    reviews.length > 0
      ? (
          reviews.reduce((acc, item) => acc + item.rating, 0) /
          reviews.length
        ).toFixed(1)
      : 0;

  const ratingCount = (star) =>
    reviews.filter((r) => r.rating === star).length;

  return (
    <div className="premium-details">
      <div className="top-section">
        <img src={product.image} alt={product.name} />

        <div className="info">
          <h2>{product.name}</h2>
          <p className="price">₹{product.price}</p>

          {/* ✅ Add to Cart Button */}
          <button
            className="add-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <p>{product.description}</p>

          {/* ⭐ Average Rating */}
          <div className="average-box">
            <h3>{average} / 5 ⭐</h3>
            <p>{reviews.length} Reviews</p>

            {[5,4,3,2,1].map((star) => (
              <div key={star} className="rating-bar">
                <span>{star}★</span>
                <div className="bar">
                  <div
                    className="fill"
                    style={{
                      width: `${
                        reviews.length
                          ? (ratingCount(star) / reviews.length) * 100
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ⭐ Write Review */}
      <div className="write-review">
        <h3>Write a Review</h3>

        <input
          type="text"
          placeholder="Your Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div className="stars">
          {[1,2,3,4,5].map((star) => (
            <span
              key={star}
              className={star <= (hover || rating) ? "star active" : "star"}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(null)}
            >
              ★
            </span>
          ))}
        </div>

        <textarea
          placeholder="Share your experience..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button onClick={handleSubmit}>Submit Review</button>
      </div>

      {/* 🗨 Reviews List */}
      <div className="reviews">
        {reviews.map((r) => (
          <div key={r.id} className="review-card">
            <div className="review-top">
              <h4>{r.username}</h4>
              <span>{r.date}</span>
            </div>
            <div className="review-stars">
              {"★".repeat(r.rating)}
              {"☆".repeat(5 - r.rating)}
            </div>
            <p>{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
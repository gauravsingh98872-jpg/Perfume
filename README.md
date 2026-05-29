# 🌸 Perfume Store — Backend (Node.js + Express + MongoDB)

## 📁 Backend File Structure

```
perfume-backend/
├── server.js                  ← Entry point (Express app + MongoDB connect)
├── .env                       ← Environment variables
├── package.json               ← Dependencies
├── seed.js                    ← Database seeder (initial data)
│
├── models/
│   ├── User.js                ← User schema (register/login/role/status)
│   ├── Product.js             ← Product schema (name/price/stock/image)
│   ├── Order.js               ← Order schema (items/status/coupon)
│   ├── Cart.js                ← Cart schema (per user)
│   ├── Wishlist.js            ← Wishlist schema (per user)
│   ├── Review.js              ← Review schema (rating/comment/status)
│   └── Coupon.js              ← Coupon schema (code/discount/expiry)
│
├── middleware/
│   ├── authMiddleware.js      ← JWT protect + adminOnly guards
│   └── uploadMiddleware.js    ← Multer image upload (to /uploads/)
│
└── routes/
    ├── authRoutes.js          ← /api/auth  (register, login, me, update)
    ├── productRoutes.js       ← /api/products (CRUD + image upload)
    ├── orderRoutes.js         ← /api/orders (place, list, status update)
    ├── userRoutes.js          ← /api/users (admin: list/block/delete)
    ├── cartRoutes.js          ← /api/cart (add/update/remove/clear)
    ├── wishlistRoutes.js      ← /api/wishlist (get/toggle)
    ├── reviewRoutes.js        ← /api/reviews (submit/approve/delete)
    └── couponRoutes.js        ← /api/coupons (create/validate/delete)
```

---

## 🚀 Setup & Run

### 1. Install dependencies
```bash
cd perfume-backend
npm install
```

### 2. Configure .env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/perfume-store
JWT_SECRET=perfume_store_super_secret_key_2024
```

### 3. Seed initial data
```bash
node seed.js
```
Admin credentials: **admin@perfume.com / admin123**

### 4. Start server
```bash
npm run dev      # development (nodemon)
npm start        # production
```

---

## 📡 API Endpoints

### 🔐 Auth  `/api/auth`
| Method | URL | Description |
|--------|-----|-------------|
| POST | /register | New user register |
| POST | /login | Login → JWT token milega |
| GET | /me | Apni profile dekho (token required) |
| PUT | /update-profile | Profile update karo |

### 🧴 Products  `/api/products`
| Method | URL | Access |
|--------|-----|--------|
| GET | / | Public — all products (search, filter, sort) |
| GET | /:id | Public — single product |
| POST | / | Admin — add product (with image) |
| PUT | /:id | Admin — update product |
| DELETE | /:id | Admin — delete product |

### 📦 Orders  `/api/orders`
| Method | URL | Access |
|--------|-----|--------|
| POST | / | User — place order |
| GET | /my-orders | User — apne orders |
| GET | / | Admin — all orders |
| PUT | /:id/status | Admin — status update |
| DELETE | /:id | Admin — delete order |

### 🛒 Cart  `/api/cart`
| Method | URL | Description |
|--------|-----|-------------|
| GET | / | Cart dekho |
| POST | /add | Item add karo |
| PUT | /update | Quantity change karo |
| DELETE | /remove/:productId | Item hatao |
| DELETE | /clear | Cart saaf karo |

### ❤️ Wishlist  `/api/wishlist`
| Method | URL | Description |
|--------|-----|-------------|
| GET | / | Wishlist dekho |
| POST | /toggle | Add/remove toggle |

### ⭐ Reviews  `/api/reviews`
| Method | URL | Access |
|--------|-----|--------|
| GET | /product/:id | Public — product reviews |
| GET | / | Admin — all reviews |
| POST | / | User — review submit |
| PUT | /:id/status | Admin — approve/reject |
| DELETE | /:id | Admin — delete |

### 🏷️ Coupons  `/api/coupons`
| Method | URL | Access |
|--------|-----|--------|
| GET | / | Admin — all coupons |
| POST | / | Admin — create coupon |
| POST | /validate | User — coupon check karo |
| PUT | /:id | Admin — update |
| DELETE | /:id | Admin — delete |

---

## 🔑 Authentication

JWT token ko **Authorization header** mein bhejo:
```
Authorization: Bearer <your_token>
```

---

## 🔗 Frontend Connect kaise karein

**`src/api/axios.js`** file banao frontend mein:

```js
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) req.headers.Authorization = `Bearer ${user.token}`;
  return req;
});

export default API;
```

Phir use karo:
```js
import API from "../api/axios";

// Login
const { data } = await API.post("/auth/login", { email, password });

// Products
const { data } = await API.get("/products");

// Add to cart
await API.post("/cart/add", { productId, quantity: 1 });
```

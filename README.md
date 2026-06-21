# ShopMate - Premium E-Commerce Application

A full-stack MERN (MongoDB, Express, React, Node.js) e-commerce application featuring a clean, modern design, product management, and streamlined checkout.

## 🚀 Features

### **Customer Features**
- **Authentication**: Secure Login and Registration with JWT.
- **Product Discovery**: Paginated product list with search and category filtering.
- **Wishlist**: Save favorite products for later.
- **Shopping Cart**: Real-time cart management with quantity controls.
- **Reviews & Ratings**: Share feedback on purchased products.
- **Orders History**: Track your past purchases and their real-time status.

### **Admin Features**
- **Analytics Dashboard**: Overview of total sales, users, and orders.
- **Product Management**: Full CRUD operations with **Direct Image Uploads** (Multer).
- **Order Management**: Update shipping statuses with a dedicated admin interface.
- **Dynamic Inventory**: Real-time stock status tracking.

---

## 🛠️ Tech Stack

**Frontend**: React, Vite, Lucide React, React Hot Toast, CSS Modules.
**Backend**: Node.js, Express, Multer, JWT.
**Database**: MongoDB (Mongoose).
**Styling**: Vanilla CSS with modern custom properties and glassmorphism.

---

## 📦 Installation

### **Prerequisites**
- Node.js (v16+)
- MongoDB Atlas account or local instance.

### **Backend Setup**
1. Navigate to `/server`.
2. Install dependencies: `npm install`.
3. Create a `.env` file based on `.env.example`.
4. Start the server: `npm run dev`.

### **Frontend Setup**
1. Navigate to `/client`.
2. Install dependencies: `npm install`.
3. Create a `.env` file: `VITE_API_URL=http://localhost:5000/api`.
4. Start the app: `npm run dev`.

---

## 🌐 Deployment

### **Frontend (Vercel)**
- Set `VITE_API_URL` to your production backend URL.
- Build command: `npm run build`.
- Output directory: `dist`.

### **Backend (Render / Heroku)**
- Set `NODE_ENV` to `production`.
- Ensure `uploads/` volume is persistent if using local storage.
- Set `MONGODB_URI` and `JWT_SECRET` in environment variables.

---

## 📄 License
MIT License.

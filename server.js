const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

// ROUTES
const authRoutes = require("./src/routes/auth");
const adminRoutes = require("./src/routes/admin");
const adminProductRoutes = require("./src/routes/adminProduct");
const orderRoutes = require("./src/routes/orders");

dotenv.config();
const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

/* ================= ROUTES ================= */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminProductRoutes);
app.use("/api/orders", orderRoutes);

/* ================= TEST ================= */
app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "API WORKING ON VERCEL" });
});

/* ================= MONGO DB ================= */
let isConnected = false;
async function connectDB() {
  if (isConnected) return;
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB error:", err.message);
  }
}

// Connect DB before every request
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

/* ================= EXPORT FOR VERCEL ================= */
// Do NOT use app.listen()
// DO NOT USE ES6 export default

module.exports = app;

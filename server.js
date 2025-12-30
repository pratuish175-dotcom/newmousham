import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

// ROUTES
import authRoutes from "./src/routes/auth.js";
import adminRoutes from "./src/routes/admin.js";
import adminProductRoutes from "./src/routes/adminProduct.js";
import orderRoutes from "./src/routes/orders.js";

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

/* ================= DATABASE ================= */
let isConnected = false;
async function connectDB() {
  if (isConnected) return;

  try {
    await mongoose.connect(process.env.MONGO_URI);
    isConnected = true;
    console.log("MongoDB connected ✔");
  } catch (err) {
    console.error("MongoDB error ❌:", err.message);
  }
}

app.use(async (req, res, next) => {
  await connectDB();
  next();
});

/* ================= EXPORT HANDLER ================= */
// Vercel will use this instead of app.listen()
export default app;

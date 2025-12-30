// // // // // import express from "express";
// // // // // import dotenv from "dotenv";
// // // // // import mongoose from "mongoose";
// // // // // import cors from "cors";

// // // // // /* ========= ROUTES ========= */
// // // // // import authRoutes from "./routes/auth.js";
// // // // // import adminRoutes from "./routes/admin.js";
// // // // // import adminProductRoutes from "./routes/adminProduct.js";
// // // // // import orderRoutes from "./routes/orders.js"; // ✅ ONLY THIS
// // // // // import adminOrdersRoutes from "./routes/adminOrders.js";


// // // // // dotenv.config();

// // // // // const app = express();

// // // // // /* ========= MIDDLEWARE ========= */
// // // // // app.use(cors());
// // // // // app.use(express.json({ limit: "10mb" }));
// // // // // app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // // // // /* ========= ROUTES ========= */
// // // // // app.use("/api/auth", authRoutes);
// // // // // app.use("/api/admin", adminRoutes);
// // // // // app.use("/api/admin", adminOrdersRoutes);
// // // // // app.use("/api/admin", adminProductRoutes);
// // // // // app.use("/api", adminProductRoutes);


// // // // // /* 🔥 ORDERS (CHECKOUT + MY ORDERS) */
// // // // // app.use("/api/orders", orderRoutes);

// // // // // /* ========= TEST ========= */
// // // // // app.get("/api/test", (req, res) => {
// // // // //   res.json({ success: true, message: "API WORKING" });
// // // // // });

// // // // // /* ========= DATABASE ========= */
// // // // // mongoose
// // // // //   .connect(process.env.MONGO_URI)
// // // // //   .then(() => console.log("✅ MongoDB connected"))
// // // // //   .catch((err) => console.error("❌ Mongo error:", err.message));

// // // // // /* ========= SERVER ========= */
// // // // // const PORT = process.env.PORT || 5000;
// // // // // app.listen(PORT, () => {
// // // // //   console.log(`🚀 Server running on http://localhost:${PORT}`);
// // // // // });
// // // // import express from "express";
// // // // import dotenv from "dotenv";
// // // // import mongoose from "mongoose";
// // // // import cors from "cors";
// // // // import path from "path";
// // // // import { fileURLToPath } from "url";

// // // // /* ========= ROUTES ========= */
// // // // import authRoutes from "./routes/auth.js";
// // // // import adminRoutes from "./routes/admin.js";
// // // // import adminProductRoutes from "./routes/adminProduct.js";
// // // // import orderRoutes from "./routes/orders.js";
// // // // import adminOrdersRoutes from "./routes/adminOrders.js";

// // // // dotenv.config();

// // // // const app = express();

// // // // /* ========= FIX __dirname (ES MODULE) ========= */
// // // // const __filename = fileURLToPath(import.meta.url);
// // // // const __dirname = path.dirname(__filename);

// // // // /* ========= MIDDLEWARE ========= */
// // // // app.use(cors());
// // // // app.use(express.json({ limit: "10mb" }));
// // // // app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // // // /* ========= API ROUTES ========= */
// // // // app.use("/api/auth", authRoutes);
// // // // app.use("/api/admin", adminRoutes);
// // // // app.use("/api/admin", adminOrdersRoutes);
// // // // app.use("/api/admin", adminProductRoutes);
// // // // app.use("/api/orders", orderRoutes);

// // // // /* ========= TEST ========= */
// // // // app.get("/api/test", (req, res) => {
// // // //   res.json({ success: true, message: "API WORKING" });
// // // // });

// // // // /* ========= FRONTEND BUILD SERVE ========= */
// // // // app.use(express.static(path.join(__dirname, "build")));

// // // // app.get("*", (req, res) => {
// // // //   res.sendFile(path.join(__dirname, "build", "index.html"));
// // // // });

// // // // /* ========= DATABASE ========= */
// // // // mongoose
// // // //   .connect(process.env.MONGO_URI)
// // // //   .then(() => console.log("✅ MongoDB connected"))
// // // //   .catch((err) => console.error("❌ Mongo error:", err.message));

// // // // /* ========= SERVER ========= */
// // // // const PORT = process.env.PORT || 5000;
// // // // app.listen(PORT, () => {
// // // //   console.log(`🚀 Server running on port ${PORT}`);
// // // // });
// // // import express from "express";
// // // import dotenv from "dotenv";
// // // import mongoose from "mongoose";
// // // import cors from "cors";
// // // import path from "path";
// // // import { fileURLToPath } from "url";

// // // /* ========= ROUTES ========= */
// // // import authRoutes from "./routes/auth.js";
// // // import adminRoutes from "./routes/admin.js";
// // // import adminProductRoutes from "./routes/adminProduct.js";
// // // import orderRoutes from "./routes/orders.js";
// // // import adminOrdersRoutes from "./routes/adminOrders.js";

// // // dotenv.config();

// // // const app = express();

// // // /* ========= FIX __dirname (ES MODULE) ========= */
// // // const __filename = fileURLToPath(import.meta.url);
// // // const __dirname = path.dirname(__filename);

// // // /* ========= MIDDLEWARE ========= */
// // // app.use(cors());
// // // app.use(express.json({ limit: "10mb" }));
// // // app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // // /* ========= API ROUTES ========= */
// // // app.use("/api/auth", authRoutes);
// // // app.use("/api/admin", adminRoutes);
// // // app.use("/api/admin", adminOrdersRoutes);
// // // app.use("/api/admin", adminProductRoutes);
// // // app.use("/api/orders", orderRoutes);

// // // /* ========= TEST ROUTE ========= */
// // // app.get("/api/test", (req, res) => {
// // //   res.json({ success: true, message: "API WORKING" });
// // // });

// // // /* ========= FRONTEND BUILD SERVE (SAFE FIX) ========= */
// // // app.use(express.static(path.join(__dirname, "../frontend/build")));

// // // app.all("/*", (req, res) => {
// // //   res.sendFile(
// // //     path.join(__dirname, "../frontend/build", "index.html")
// // //   );
// // // });

// // // /* ========= DATABASE ========= */
// // // mongoose
// // //   .connect(process.env.MONGO_URI)
// // //   .then(() => console.log("✅ MongoDB connected"))
// // //   .catch((err) => console.error("❌ Mongo error:", err.message));

// // // /* ========= SERVER ========= */
// // // const PORT = process.env.PORT || 5000;
// // // app.listen(PORT, () => {
// // //   console.log(`🚀 Server running on port ${PORT}`);
// // // });
// // import express from "express";
// // import dotenv from "dotenv";
// // import mongoose from "mongoose";
// // import cors from "cors";
// // import path from "path";
// // import { fileURLToPath } from "url";

// // /* ========= ROUTES ========= */
// // import authRoutes from "./routes/auth.js";
// // import adminRoutes from "./routes/admin.js";
// // import adminProductRoutes from "./routes/adminProduct.js";
// // import orderRoutes from "./routes/orders.js";
// // import adminOrdersRoutes from "./routes/adminOrders.js";

// // dotenv.config();

// // const app = express();

// // /* ========= FIX __dirname (ES MODULE) ========= */
// // const __filename = fileURLToPath(import.meta.url);
// // const __dirname = path.dirname(__filename);

// // /* ========= MIDDLEWARE ========= */
// // app.use(cors());
// // app.use(express.json({ limit: "10mb" }));
// // app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // /* ========= API ROUTES ========= */
// // app.use("/api/auth", authRoutes);
// // app.use("/api/admin", adminRoutes);
// // app.use("/api/admin", adminOrdersRoutes);
// // app.use("/api/admin", adminProductRoutes);
// // app.use("/api/orders", orderRoutes);

// // /* ========= TEST ROUTE ========= */
// // app.get("/api/test", (req, res) => {
// //   res.json({ success: true, message: "API WORKING" });
// // });

// // /* ========= FRONTEND BUILD SERVE (SAFE – NO WILDCARD STRING) ========= */
// // app.use(express.static(path.join(__dirname, "../frontend/build")));

// // /* ⚠️ CATCH-ALL (NO "*", NO "/*") */
// // app.use((req, res) => {
// //   res.sendFile(
// //     path.join(__dirname, "../frontend/build", "index.html")
// //   );
// // });

// // /* ========= DATABASE ========= */
// // mongoose
// //   .connect(process.env.MONGO_URI)
// //   .then(() => console.log("✅ MongoDB connected"))
// //   .catch((err) => console.error("❌ Mongo error:", err.message));

// // /* ========= SERVER ========= */
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// // });
// // // 

// import express from "express";
// import dotenv from "dotenv";
// import mongoose from "mongoose";
// import cors from "cors";
// import path from "path";
// import { fileURLToPath } from "url";

// /* ========= ROUTES ========= */
// import authRoutes from "./routes/auth.js";
// import adminRoutes from "./routes/admin.js";
// import adminProductRoutes from "./routes/adminProduct.js";
// import adminOrdersRoutes from "./routes/adminOrders.js";
// import orderRoutes from "./routes/orders.js";
// import productRoutes from "./routes/product.js"; // 🔥 IMPORTANT

// dotenv.config();

// const app = express();

// /* ========= FIX __dirname ========= */
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// /* ========= MIDDLEWARE ========= */
// app.use(cors());
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// /* ========= API ROUTES ========= */
// app.use("/api/auth", authRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/admin", adminOrdersRoutes);
// app.use("/api/admin", adminProductRoutes);
// app.use("/api/orders", orderRoutes);
// app.use("/api/product", productRoutes); // 🔥 PRODUCTS FIX

// /* ========= TEST ========= */
// app.get("/api/test", (req, res) => {
//   res.json({ success: true, message: "API WORKING" });
// });

// /* ========= FRONTEND BUILD SERVE ========= */
// /*
// index.js location  : backend/src/index.js
// frontend build    : frontend/build
// */
// const frontendBuildPath = path.join(__dirname, "../../frontend/build");

// app.use(express.static(frontendBuildPath));

// /* ✅ SAFE CATCH-ALL (NO *, NO /* ) */
// app.use((req, res) => {
//   res.sendFile(path.join(frontendBuildPath, "index.html"));
// });

// /* ========= DATABASE ========= */
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => console.error("❌ Mongo error:", err.message));

// /* ========= SERVER ========= */
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

/* ========= ROUTES ========= */
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import adminProductRoutes from "./routes/adminProduct.js";
import adminOrdersRoutes from "./routes/adminOrders.js";
import orderRoutes from "./routes/orders.js";
import productRoutes from "./routes/product.js"; // ✅ FILE NAME MATCHES

dotenv.config();

const app = express();

/* ========= FIX __dirname (ES MODULE) ========= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ========= MIDDLEWARE ========= */
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

/* ========= API ROUTES ========= */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminOrdersRoutes);
app.use("/api/admin", adminProductRoutes);
app.use("/api/orders", orderRoutes);

/* 🔥 PRODUCTS API (IMPORTANT) */
app.use("/api/products", productRoutes);

/* ========= TEST ========= */
app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "API WORKING" });
});

/* ========= FRONTEND BUILD SERVE ========= */
/*
index.js path  : backend/src/index.js
frontend build: frontend/build
*/
const frontendBuildPath = path.join(__dirname, "../../frontend/build");

app.use(express.static(frontendBuildPath));

/* ✅ SAFE CATCH-ALL (NO *, NO /* ) */
app.use((req, res) => {
  res.sendFile(path.join(frontendBuildPath, "index.html"));
});

/* ========= DATABASE ========= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Mongo error:", err.message));

/* ========= SERVER ========= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

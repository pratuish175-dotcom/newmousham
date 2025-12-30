// // // backend/src/models/Product.js
// // import mongoose from "mongoose";

// // const productSchema = new mongoose.Schema(
// //   {
// //     name: {
// //       type: String,
// //       required: true,
// //       trim: true,
// //     },

// //     price: {
// //       type: Number,
// //       required: true,
// //       min: 0,
// //     },

// //     category: {
// //       type: String,
// //       trim: true,
// //     },

// //     ageGroup: {
// //       type: String,
// //       trim: true,
// //     },

// //     imageUrl: {
// //       type: String,
// //       trim: true,
// //     },

// //     description: {
// //       type: String,
// //       trim: true,
// //     },

// //     // 🔥 INVENTORY
// //     stock: {
// //       type: Number,
// //       default: 0,
// //       min: 0,
// //     },

// //     isActive: {
// //       type: Boolean,
// //       default: true,
// //     },
// //   },
// //   {
// //     timestamps: true,
// //   }
// // );

// // const Product = mongoose.model("Product", productSchema);
// // export default Product;

// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     price: {
//       type: Number,
//       required: true,
//       min: 0,
//     },

//     category: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     ageGroup: {
//       type: String,
//       trim: true, // "3-4", "4-5"
//     },

//     sizes: {
//       type: [String], // ["S","M","L","XL"]
//       default: [],
//     },

//     imageUrl: {
//       type: String,
//       trim: true,
//     },

//     description: {
//       type: String,
//       trim: true,
//     },

//     /* 🔥 INVENTORY */
//     stock: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },

//     isActive: {
//       type: Boolean,
//       default: true,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// export default mongoose.model("Product", productSchema);
import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

/* =====================================
   GET ALL PRODUCTS (USER + ADMIN)
   ===================================== */
router.get("/", async (req, res) => {
  try {
    const {
      q = "",
      category = "",
      ageGroup = "",
    } = req.query;

    const filter = {
      isActive: true,
      name: { $regex: q, $options: "i" },
    };

    if (category) filter.category = category;
    if (ageGroup) filter.ageGroup = ageGroup;

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error("❌ Products fetch error:", error.message);
    res.status(500).json({ message: "Failed to load products" });
  }
});

/* =====================================
   GET SINGLE PRODUCT
   ===================================== */
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to load product" });
  }
});

export default router;

// import express from "express";
// import { getProducts, addProduct } from "../controllers/productController.js";

// const router = express.Router();

// router.get("/", getProducts);
// router.post("/", addProduct);

// export default router;

import express from "express";
import { getProducts, createProduct, deleteProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.delete("/:id", deleteProduct); // 👈 New delete route

export default router;


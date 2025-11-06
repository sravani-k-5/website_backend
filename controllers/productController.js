import Product from "../models/Product.js";

// GET all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD new product (Admin)
// ADD new product (Admin)
export const createProduct = async (req, res) => {
  try {
    const { name, price, image, category } = req.body;
    const product = new Product({ name, price, image, category });
    await product.save();
    res.status(201).json({ message: "✅ Product added successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Backwards-compatible alias (in case other modules import addProduct)
export const addProduct = createProduct;


// DELETE a product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

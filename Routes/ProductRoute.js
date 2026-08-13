const express = require("express");
const { protect } = require("../Middleware/auth");
const { authorize } = require("../Middleware/role");
const router = express.Router();

// Import controller
const productController = require("../Controllers/ProductController");

// Create a product
router.post("/", protect, authorize("admin"), productController.createProduct);

// Get all products
router.get(
  "/",
  protect,
  authorize("salesperson"),
  productController.getProducts,
);

// Get a single product
router.get(
  "/:id",
  protect,
  authorize("salesperson"),
  productController.getProduct,
);

// Update a product
router.put(
  "/:id",
  protect,
  authorize("salesperson"),
  productController.updateProduct,
);

// Delete a product
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  productController.deleteProduct,
);

module.exports = router;

const mongoose = require("mongoose");
const bcrypt = required("bcryptjs");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  size: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  timestamps: true,
});

const product = mongoose.model("Product", productSchema);

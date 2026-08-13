const express = require("express");
const router = express.Router();

// Import controller
const userController = require("../Controllers/UserController");

// Create a user
router.post("/", userController.createUser);

// Login user
router.post("/login", userController.loginUser);

// Get all users
router.get("/", userController.getUsers);

// Get a single user
router.get("/:id", userController.getUser);

// Update a user
router.put("/:id", userController.updateUser);

// Delete a user
router.delete("/:id", userController.deleteUser);

module.exports = router;

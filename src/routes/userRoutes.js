const express = require("express");
const { userController } = require("../controllers");
const { protect, admin } = require("../middlewares/authMiddleware");

const router = express.Router();

// Public routes
router.post("/login", userController.loginUser);

// Protected routes
router.use(protect);

// Get current user profile
router.get("/profile", userController.getUserProfile);

// Get doctors
router.get("/doctors", userController.getDoctors);

// Update user password (self only)
router.patch("/:id/password", userController.updatePassword);

// Admin only routes
router.use(admin);

// Register new user (admin only)
router.post("/register", userController.registerUser);

// Get all users (admin only)
router.get("/", userController.getAllUsers);

// Get user by ID (admin only)
router.get("/:id", userController.getUserById);

// Update user (admin only)
router.put("/:id", userController.updateUser);

// Delete user (admin only)
router.delete("/:id", userController.deleteUser);

module.exports = router;

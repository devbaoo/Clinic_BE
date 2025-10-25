const express = require("express");
const { statController } = require("../controllers");
const { protect, admin } = require("../middlewares/authMiddleware");

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get latest stats
router.get("/latest", statController.getLatestStats);

// Generate stats for today (admin only)
router.post("/generate", admin, statController.generateDailyStats);

module.exports = router;

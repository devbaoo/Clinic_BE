const express = require("express");
const { activityLogController } = require("../controllers");
const { protect, admin } = require("../middlewares/authMiddleware");

const router = express.Router();

// All routes require authentication and admin role
router.use(protect, admin);

// Get activity logs
router.get("/", activityLogController.getActivityLogs);

// Get user activity logs
router.get("/user/:userId", activityLogController.getUserActivityLogs);

// Get entity activity logs
router.get(
  "/entity/:entityType/:entityId",
  activityLogController.getEntityActivityLogs
);

module.exports = router;

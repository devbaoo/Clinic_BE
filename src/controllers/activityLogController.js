const { activityLogService } = require("../services");

/**
 * Get activity logs
 * @route GET /api/activity-logs
 */
const getActivityLogs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await activityLogService.getActivityLogs(
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get user activity logs
 * @route GET /api/activity-logs/user/:userId
 */
const getUserActivityLogs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await activityLogService.getUserActivityLogs(
      req.params.userId,
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get entity activity logs
 * @route GET /api/activity-logs/entity/:entityType/:entityId
 */
const getEntityActivityLogs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const { entityType, entityId } = req.params;

    const result = await activityLogService.getEntityActivityLogs(
      entityType,
      entityId,
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getActivityLogs,
  getUserActivityLogs,
  getEntityActivityLogs,
};

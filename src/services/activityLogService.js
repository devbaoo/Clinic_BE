const { ActivityLog } = require("../models");

/**
 * Log activity
 */
const logActivity = async (
  userId,
  action,
  entityType,
  entityId,
  details = {}
) => {
  const log = new ActivityLog({
    userId,
    action,
    entityType,
    entityId,
    details,
  });

  return await log.save();
};

/**
 * Get activity logs with pagination
 */
const getActivityLogs = async (page = 1, limit = 10, filter = {}) => {
  const skip = (page - 1) * limit;

  const logs = await ActivityLog.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate("userId", "username fullName");

  const total = await ActivityLog.countDocuments(filter);

  return {
    logs,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  };
};

/**
 * Get user activity logs
 */
const getUserActivityLogs = async (userId, page = 1, limit = 10) => {
  return await getActivityLogs(page, limit, { userId });
};

/**
 * Get entity activity logs
 */
const getEntityActivityLogs = async (
  entityType,
  entityId,
  page = 1,
  limit = 10
) => {
  return await getActivityLogs(page, limit, { entityType, entityId });
};

module.exports = {
  logActivity,
  getActivityLogs,
  getUserActivityLogs,
  getEntityActivityLogs,
};

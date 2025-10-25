const { statService } = require("../services");

/**
 * Get latest stats
 * @route GET /api/stats/latest
 */
const getLatestStats = async (req, res) => {
  try {
    const stats = await statService.getLatestStats();

    if (!stats) {
      return res.status(404).json({ message: "Không có thống kê" });
    }

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Generate stats for today
 * @route POST /api/stats/generate
 */
const generateDailyStats = async (req, res) => {
  try {
    const stats = await statService.generateDailyStats();
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getLatestStats,
  generateDailyStats,
};

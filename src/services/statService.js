const { Stat, Patient, Appointment } = require("../models");

/**
 * Get latest stats
 */
const getLatestStats = async () => {
  const stats = await Stat.findOne().sort({ date: -1 });
  return stats;
};

/**
 * Generate stats for today
 */
const generateDailyStats = async () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  // Count patients by status
  const totalPatients = await Patient.countDocuments();
  const activePatients = await Patient.countDocuments({ status: "Hoạt động" });
  const pausedPatients = await Patient.countDocuments({ status: "Tạm dừng" });
  const newPatients = await Patient.countDocuments({
    createdAt: { $gte: today, $lte: endOfDay },
  });

  // Count appointments for today
  const appointmentsToday = await Appointment.countDocuments({
    date: { $gte: today, $lte: endOfDay },
  });

  const completedAppointments = await Appointment.countDocuments({
    date: { $gte: today, $lte: endOfDay },
    status: "Đã hoàn thành",
  });

  const pendingAppointments = await Appointment.countDocuments({
    date: { $gte: today, $lte: endOfDay },
    status: { $in: ["Đã xác nhận", "Chờ", "Đang khám"] },
  });

  // Create or update stats for today
  const stats = await Stat.findOneAndUpdate(
    { date: { $gte: today, $lte: endOfDay } },
    {
      totalPatients,
      activePatients,
      pausedPatients,
      newPatients,
      appointmentsToday,
      completedAppointments,
      pendingAppointments,
      date: new Date(),
    },
    { new: true, upsert: true }
  );

  return stats;
};

module.exports = {
  getLatestStats,
  generateDailyStats,
};

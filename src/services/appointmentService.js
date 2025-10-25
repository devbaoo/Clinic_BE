const { Appointment } = require("../models");

/**
 * Get all appointments with pagination
 */
const getAllAppointments = async (page = 1, limit = 10, filter = {}) => {
  const skip = (page - 1) * limit;

  const appointments = await Appointment.find(filter)
    .sort({ date: 1, time: 1 })
    .skip(skip)
    .limit(limit)
    .populate("patientId", "name phone")
    .populate("doctorId", "fullName specialization");

  const total = await Appointment.countDocuments(filter);

  return {
    appointments,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  };
};

/**
 * Get appointments for a specific date
 */
const getAppointmentsByDate = async (date, page = 1, limit = 10) => {
  const startDate = new Date(date);
  startDate.setHours(0, 0, 0, 0);

  const endDate = new Date(date);
  endDate.setHours(23, 59, 59, 999);

  return await getAllAppointments(page, limit, {
    date: {
      $gte: startDate,
      $lte: endDate,
    },
  });
};

/**
 * Get appointments for a patient
 */
const getAppointmentsByPatientId = async (patientId, page = 1, limit = 10) => {
  return await getAllAppointments(page, limit, { patientId });
};

/**
 * Get appointments for a doctor
 */
const getAppointmentsByDoctorId = async (doctorId, page = 1, limit = 10) => {
  return await getAllAppointments(page, limit, { doctorId });
};

/**
 * Get appointment by ID
 */
const getAppointmentById = async (id) => {
  return await Appointment.findById(id)
    .populate("patientId", "name phone email")
    .populate("doctorId", "fullName specialization");
};

/**
 * Create a new appointment
 */
const createAppointment = async (appointmentData) => {
  const appointment = new Appointment(appointmentData);
  return await appointment.save();
};

/**
 * Update an appointment
 */
const updateAppointment = async (id, appointmentData) => {
  return await Appointment.findByIdAndUpdate(id, appointmentData, {
    new: true,
    runValidators: true,
  });
};

/**
 * Update appointment status
 */
const updateAppointmentStatus = async (id, status) => {
  return await Appointment.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
};

/**
 * Delete an appointment
 */
const deleteAppointment = async (id) => {
  return await Appointment.findByIdAndDelete(id);
};

module.exports = {
  getAllAppointments,
  getAppointmentsByDate,
  getAppointmentsByPatientId,
  getAppointmentsByDoctorId,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
};

const { appointmentService, activityLogService } = require("../services");

/**
 * Get all appointments
 * @route GET /api/appointments
 */
const getAllAppointments = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    const result = await appointmentService.getAllAppointments(
      parseInt(page),
      parseInt(limit),
      filter
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get appointments for a specific date
 * @route GET /api/appointments/date/:date
 */
const getAppointmentsByDate = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await appointmentService.getAppointmentsByDate(
      req.params.date,
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get appointments for a patient
 * @route GET /api/appointments/patient/:patientId
 */
const getAppointmentsByPatientId = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await appointmentService.getAppointmentsByPatientId(
      req.params.patientId,
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get appointments for a doctor
 * @route GET /api/appointments/doctor/:doctorId
 */
const getAppointmentsByDoctorId = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await appointmentService.getAppointmentsByDoctorId(
      req.params.doctorId,
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get appointment by ID
 * @route GET /api/appointments/:id
 */
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await appointmentService.getAppointmentById(
      req.params.id
    );

    if (!appointment) {
      return res.status(404).json({ message: "Không tìm thấy lịch khám" });
    }

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new appointment
 * @route POST /api/appointments
 */
const createAppointment = async (req, res) => {
  try {
    const appointment = await appointmentService.createAppointment(req.body);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "create_appointment",
      "appointment",
      appointment._id,
      {
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        date: appointment.date,
        time: appointment.time,
      }
    );

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update an appointment
 * @route PUT /api/appointments/:id
 */
const updateAppointment = async (req, res) => {
  try {
    const appointment = await appointmentService.updateAppointment(
      req.params.id,
      req.body
    );

    if (!appointment) {
      return res.status(404).json({ message: "Không tìm thấy lịch khám" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_appointment",
      "appointment",
      appointment._id,
      {
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        date: appointment.date,
        time: appointment.time,
      }
    );

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update appointment status
 * @route PATCH /api/appointments/:id/status
 */
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Thiếu trạng thái" });
    }

    const appointment = await appointmentService.updateAppointmentStatus(
      req.params.id,
      status
    );

    if (!appointment) {
      return res.status(404).json({ message: "Không tìm thấy lịch khám" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_appointment_status",
      "appointment",
      appointment._id,
      {
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        status,
      }
    );

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete an appointment
 * @route DELETE /api/appointments/:id
 */
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await appointmentService.getAppointmentById(
      req.params.id
    );

    if (!appointment) {
      return res.status(404).json({ message: "Không tìm thấy lịch khám" });
    }

    await appointmentService.deleteAppointment(req.params.id);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "delete_appointment",
      "appointment",
      req.params.id,
      {
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
      }
    );

    res.status(200).json({ message: "Xóa lịch khám thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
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

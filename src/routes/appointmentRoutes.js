const express = require("express");
const { appointmentController } = require("../controllers");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get all appointments
router.get("/", appointmentController.getAllAppointments);

// Get appointments for a specific date
router.get("/date/:date", appointmentController.getAppointmentsByDate);

// Get appointments for a patient
router.get(
  "/patient/:patientId",
  appointmentController.getAppointmentsByPatientId
);

// Get appointments for a doctor
router.get(
  "/doctor/:doctorId",
  appointmentController.getAppointmentsByDoctorId
);

// Get appointment by ID
router.get("/:id", appointmentController.getAppointmentById);

// Create a new appointment
router.post("/", appointmentController.createAppointment);

// Update an appointment
router.put("/:id", appointmentController.updateAppointment);

// Update appointment status
router.patch("/:id/status", appointmentController.updateAppointmentStatus);

// Delete an appointment
router.delete("/:id", appointmentController.deleteAppointment);

module.exports = router;

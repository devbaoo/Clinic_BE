const express = require("express");
const { patientController } = require("../controllers");
const { protect, admin } = require("../middlewares/authMiddleware");

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get all patients
router.get("/", patientController.getAllPatients);

// Search patients
router.get("/search", patientController.searchPatients);

// Get patient by ID
router.get("/:id", patientController.getPatientById);

// Create a new patient
router.post("/", patientController.createPatient);

// Update a patient
router.put("/:id", patientController.updatePatient);

// Update patient status
router.patch("/:id/status", patientController.updatePatientStatus);

// Delete a patient - Admin only
router.delete("/:id", admin, patientController.deletePatient);

module.exports = router;

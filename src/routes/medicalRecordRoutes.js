const express = require("express");
const { medicalRecordController } = require("../controllers");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get medical record by patient ID
router.get(
  "/patient/:patientId",
  medicalRecordController.getMedicalRecordByPatientId
);

// Get medical record by ID
router.get("/:id", medicalRecordController.getMedicalRecordById);

// Create a new medical record
router.post("/", medicalRecordController.createMedicalRecord);

// Update a medical record
router.put("/:id", medicalRecordController.updateMedicalRecord);

// Delete a medical record
router.delete("/:id", medicalRecordController.deleteMedicalRecord);

module.exports = router;

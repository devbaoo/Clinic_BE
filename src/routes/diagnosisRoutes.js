const express = require("express");
const { diagnosisController } = require("../controllers");
const { protect, doctor } = require("../middlewares/authMiddleware");

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get all diagnoses for a patient
router.get("/patient/:patientId", diagnosisController.getDiagnosesByPatientId);

// Get diagnosis by ID
router.get("/:id", diagnosisController.getDiagnosisById);

// Create a new diagnosis - Doctor only
router.post("/", doctor, diagnosisController.createDiagnosis);

// Update a diagnosis - Doctor only
router.put("/:id", doctor, diagnosisController.updateDiagnosis);

// Delete a diagnosis - Doctor only
router.delete("/:id", doctor, diagnosisController.deleteDiagnosis);

module.exports = router;

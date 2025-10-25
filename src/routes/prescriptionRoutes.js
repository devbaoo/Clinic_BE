const express = require("express");
const { prescriptionController } = require("../controllers");
const { protect, doctor } = require("../middlewares/authMiddleware");

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get all prescriptions
router.get("/", prescriptionController.getAllPrescriptions);

// Get prescriptions for a patient
router.get(
  "/patient/:patientId",
  prescriptionController.getPrescriptionsByPatientId
);

// Get prescription by ID with items
router.get("/:id", prescriptionController.getPrescriptionById);

// Create a new prescription with items - Doctor only
router.post("/", doctor, prescriptionController.createPrescription);

// Update a prescription - Doctor only
router.put("/:id", doctor, prescriptionController.updatePrescription);

// Update prescription status
router.patch("/:id/status", prescriptionController.updatePrescriptionStatus);

// Delete a prescription and its items - Doctor only
router.delete("/:id", doctor, prescriptionController.deletePrescription);

// Add item to prescription - Doctor only
router.post("/:id/items", doctor, prescriptionController.addPrescriptionItem);

// Update prescription item - Doctor only
router.put(
  "/items/:itemId",
  doctor,
  prescriptionController.updatePrescriptionItem
);

// Delete prescription item - Doctor only
router.delete(
  "/items/:itemId",
  doctor,
  prescriptionController.deletePrescriptionItem
);

module.exports = router;

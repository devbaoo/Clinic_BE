const express = require("express");
const patientRoutes = require("./patientRoutes");
const medicalRecordRoutes = require("./medicalRecordRoutes");
const diagnosisRoutes = require("./diagnosisRoutes");
const appointmentRoutes = require("./appointmentRoutes");
const prescriptionRoutes = require("./prescriptionRoutes");
const userRoutes = require("./userRoutes");
const statRoutes = require("./statRoutes");
const activityLogRoutes = require("./activityLogRoutes");

const router = express.Router();

// API routes
router.use("/api/patients", patientRoutes);
router.use("/api/medical-records", medicalRecordRoutes);
router.use("/api/diagnoses", diagnosisRoutes);
router.use("/api/appointments", appointmentRoutes);
router.use("/api/prescriptions", prescriptionRoutes);
router.use("/api/users", userRoutes);
router.use("/api/stats", statRoutes);
router.use("/api/activity-logs", activityLogRoutes);

module.exports = router;

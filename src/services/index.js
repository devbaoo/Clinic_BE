const patientService = require("./patientService");
const medicalRecordService = require("./medicalRecordService");
const diagnosisService = require("./diagnosisService");
const appointmentService = require("./appointmentService");
const prescriptionService = require("./prescriptionService");
const userService = require("./userService");
const statService = require("./statService");
const activityLogService = require("./activityLogService");

module.exports = {
  patientService,
  medicalRecordService,
  diagnosisService,
  appointmentService,
  prescriptionService,
  userService,
  statService,
  activityLogService,
};

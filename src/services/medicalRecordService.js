const { MedicalRecord } = require("../models");

/**
 * Get medical record by patient ID
 */
const getMedicalRecordByPatientId = async (patientId) => {
  return await MedicalRecord.findOne({ patientId });
};

/**
 * Get medical record by ID
 */
const getMedicalRecordById = async (id) => {
  return await MedicalRecord.findById(id);
};

/**
 * Create a new medical record
 */
const createMedicalRecord = async (medicalRecordData) => {
  const medicalRecord = new MedicalRecord(medicalRecordData);
  return await medicalRecord.save();
};

/**
 * Update a medical record
 */
const updateMedicalRecord = async (id, medicalRecordData) => {
  return await MedicalRecord.findByIdAndUpdate(id, medicalRecordData, {
    new: true,
    runValidators: true,
  });
};

/**
 * Delete a medical record
 */
const deleteMedicalRecord = async (id) => {
  return await MedicalRecord.findByIdAndDelete(id);
};

module.exports = {
  getMedicalRecordByPatientId,
  getMedicalRecordById,
  createMedicalRecord,
  updateMedicalRecord,
  deleteMedicalRecord,
};

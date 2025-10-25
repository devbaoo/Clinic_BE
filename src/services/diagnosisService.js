const { Diagnosis } = require("../models");

/**
 * Get all diagnoses for a patient
 */
const getDiagnosesByPatientId = async (patientId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const diagnoses = await Diagnosis.find({ patientId })
    .sort({ date: -1 })
    .skip(skip)
    .limit(limit)
    .populate("doctorId", "fullName specialization");

  const total = await Diagnosis.countDocuments({ patientId });

  return {
    diagnoses,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  };
};

/**
 * Get diagnosis by ID
 */
const getDiagnosisById = async (id) => {
  return await Diagnosis.findById(id).populate(
    "doctorId",
    "fullName specialization"
  );
};

/**
 * Create a new diagnosis
 */
const createDiagnosis = async (diagnosisData) => {
  const diagnosis = new Diagnosis(diagnosisData);
  return await diagnosis.save();
};

/**
 * Update a diagnosis
 */
const updateDiagnosis = async (id, diagnosisData) => {
  return await Diagnosis.findByIdAndUpdate(id, diagnosisData, {
    new: true,
    runValidators: true,
  });
};

/**
 * Delete a diagnosis
 */
const deleteDiagnosis = async (id) => {
  return await Diagnosis.findByIdAndDelete(id);
};

module.exports = {
  getDiagnosesByPatientId,
  getDiagnosisById,
  createDiagnosis,
  updateDiagnosis,
  deleteDiagnosis,
};

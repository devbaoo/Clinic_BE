const { Patient } = require("../models");

/**
 * Get all patients with pagination
 */
const getAllPatients = async (page = 1, limit = 10, filter = {}) => {
  const skip = (page - 1) * limit;
  const patients = await Patient.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Patient.countDocuments(filter);

  return {
    patients,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  };
};

/**
 * Get a patient by ID
 */
const getPatientById = async (id) => {
  return await Patient.findById(id);
};

/**
 * Create a new patient
 */
const createPatient = async (patientData) => {
  const patient = new Patient(patientData);
  return await patient.save();
};

/**
 * Update a patient
 */
const updatePatient = async (id, patientData) => {
  return await Patient.findByIdAndUpdate(id, patientData, {
    new: true,
    runValidators: true,
  });
};

/**
 * Delete a patient
 */
const deletePatient = async (id) => {
  return await Patient.findByIdAndDelete(id);
};

/**
 * Search patients
 */
const searchPatients = async (searchTerm, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const query = {
    $or: [
      { name: { $regex: searchTerm, $options: "i" } },
      { phone: { $regex: searchTerm, $options: "i" } },
      { email: { $regex: searchTerm, $options: "i" } },
      { idNumber: { $regex: searchTerm, $options: "i" } },
    ],
  };

  const patients = await Patient.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Patient.countDocuments(query);

  return {
    patients,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  };
};

/**
 * Update patient status
 */
const updatePatientStatus = async (id, status) => {
  return await Patient.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
};

module.exports = {
  getAllPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
  searchPatients,
  updatePatientStatus,
};

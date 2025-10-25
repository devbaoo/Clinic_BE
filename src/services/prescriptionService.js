const { Prescription, PrescriptionItem } = require("../models");

/**
 * Get all prescriptions with pagination
 */
const getAllPrescriptions = async (page = 1, limit = 10, filter = {}) => {
  const skip = (page - 1) * limit;

  const prescriptions = await Prescription.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate("patientId", "name")
    .populate("doctorId", "fullName");

  const total = await Prescription.countDocuments(filter);

  return {
    prescriptions,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  };
};

/**
 * Get prescriptions for a patient
 */
const getPrescriptionsByPatientId = async (patientId, page = 1, limit = 10) => {
  return await getAllPrescriptions(page, limit, { patientId });
};

/**
 * Get prescription by ID with items
 */
const getPrescriptionById = async (id) => {
  const prescription = await Prescription.findById(id)
    .populate("patientId", "name phone")
    .populate("doctorId", "fullName specialization");

  if (!prescription) {
    return null;
  }

  const items = await PrescriptionItem.find({ prescriptionId: id });

  return {
    prescription,
    items,
  };
};

/**
 * Create a new prescription with items
 */
const createPrescription = async (prescriptionData, items) => {
  // Create prescription
  const prescription = new Prescription(prescriptionData);
  const savedPrescription = await prescription.save();

  // Create prescription items
  if (items && items.length > 0) {
    const prescriptionItems = items.map((item) => ({
      ...item,
      prescriptionId: savedPrescription._id,
    }));

    await PrescriptionItem.insertMany(prescriptionItems);
  }

  return await getPrescriptionById(savedPrescription._id);
};

/**
 * Update a prescription
 */
const updatePrescription = async (id, prescriptionData) => {
  return await Prescription.findByIdAndUpdate(id, prescriptionData, {
    new: true,
    runValidators: true,
  });
};

/**
 * Update prescription status
 */
const updatePrescriptionStatus = async (id, status) => {
  return await Prescription.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
};

/**
 * Delete a prescription and its items
 */
const deletePrescription = async (id) => {
  // Delete prescription items first
  await PrescriptionItem.deleteMany({ prescriptionId: id });

  // Delete prescription
  return await Prescription.findByIdAndDelete(id);
};

/**
 * Add item to prescription
 */
const addPrescriptionItem = async (prescriptionId, itemData) => {
  const item = new PrescriptionItem({
    ...itemData,
    prescriptionId,
  });

  return await item.save();
};

/**
 * Update prescription item
 */
const updatePrescriptionItem = async (itemId, itemData) => {
  return await PrescriptionItem.findByIdAndUpdate(itemId, itemData, {
    new: true,
    runValidators: true,
  });
};

/**
 * Delete prescription item
 */
const deletePrescriptionItem = async (itemId) => {
  return await PrescriptionItem.findByIdAndDelete(itemId);
};

module.exports = {
  getAllPrescriptions,
  getPrescriptionsByPatientId,
  getPrescriptionById,
  createPrescription,
  updatePrescription,
  updatePrescriptionStatus,
  deletePrescription,
  addPrescriptionItem,
  updatePrescriptionItem,
  deletePrescriptionItem,
};

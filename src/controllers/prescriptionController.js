const { prescriptionService, activityLogService } = require("../services");

/**
 * Get all prescriptions
 * @route GET /api/prescriptions
 */
const getAllPrescriptions = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    const result = await prescriptionService.getAllPrescriptions(
      parseInt(page),
      parseInt(limit),
      filter
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get prescriptions for a patient
 * @route GET /api/prescriptions/patient/:patientId
 */
const getPrescriptionsByPatientId = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await prescriptionService.getPrescriptionsByPatientId(
      req.params.patientId,
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get prescription by ID with items
 * @route GET /api/prescriptions/:id
 */
const getPrescriptionById = async (req, res) => {
  try {
    const result = await prescriptionService.getPrescriptionById(req.params.id);

    if (!result) {
      return res.status(404).json({ message: "Không tìm thấy đơn thuốc" });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new prescription with items
 * @route POST /api/prescriptions
 */
const createPrescription = async (req, res) => {
  try {
    const { items, ...prescriptionData } = req.body;

    // Add doctor ID from authenticated user
    prescriptionData.doctorId = req.user.id;

    const result = await prescriptionService.createPrescription(
      prescriptionData,
      items
    );

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "create_prescription",
      "prescription",
      result.prescription._id,
      { patientId: result.prescription.patientId }
    );

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update a prescription
 * @route PUT /api/prescriptions/:id
 */
const updatePrescription = async (req, res) => {
  try {
    const prescription = await prescriptionService.updatePrescription(
      req.params.id,
      req.body
    );

    if (!prescription) {
      return res.status(404).json({ message: "Không tìm thấy đơn thuốc" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_prescription",
      "prescription",
      prescription._id,
      { patientId: prescription.patientId }
    );

    res.status(200).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update prescription status
 * @route PATCH /api/prescriptions/:id/status
 */
const updatePrescriptionStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Thiếu trạng thái" });
    }

    const prescription = await prescriptionService.updatePrescriptionStatus(
      req.params.id,
      status
    );

    if (!prescription) {
      return res.status(404).json({ message: "Không tìm thấy đơn thuốc" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_prescription_status",
      "prescription",
      prescription._id,
      { patientId: prescription.patientId, status }
    );

    res.status(200).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete a prescription and its items
 * @route DELETE /api/prescriptions/:id
 */
const deletePrescription = async (req, res) => {
  try {
    const prescription = await prescriptionService.getPrescriptionById(
      req.params.id
    );

    if (!prescription) {
      return res.status(404).json({ message: "Không tìm thấy đơn thuốc" });
    }

    await prescriptionService.deletePrescription(req.params.id);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "delete_prescription",
      "prescription",
      req.params.id,
      { patientId: prescription.prescription.patientId }
    );

    res.status(200).json({ message: "Xóa đơn thuốc thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Add item to prescription
 * @route POST /api/prescriptions/:id/items
 */
const addPrescriptionItem = async (req, res) => {
  try {
    const item = await prescriptionService.addPrescriptionItem(
      req.params.id,
      req.body
    );

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "add_prescription_item",
      "prescription_item",
      item._id,
      { prescriptionId: req.params.id, name: item.name }
    );

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update prescription item
 * @route PUT /api/prescriptions/items/:itemId
 */
const updatePrescriptionItem = async (req, res) => {
  try {
    const item = await prescriptionService.updatePrescriptionItem(
      req.params.itemId,
      req.body
    );

    if (!item) {
      return res.status(404).json({ message: "Không tìm thấy thuốc" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_prescription_item",
      "prescription_item",
      item._id,
      { prescriptionId: item.prescriptionId, name: item.name }
    );

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete prescription item
 * @route DELETE /api/prescriptions/items/:itemId
 */
const deletePrescriptionItem = async (req, res) => {
  try {
    const item = await prescriptionService.deletePrescriptionItem(
      req.params.itemId
    );

    if (!item) {
      return res.status(404).json({ message: "Không tìm thấy thuốc" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "delete_prescription_item",
      "prescription_item",
      req.params.itemId,
      { prescriptionId: item.prescriptionId, name: item.name }
    );

    res.status(200).json({ message: "Xóa thuốc thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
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

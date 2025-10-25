const { diagnosisService, activityLogService } = require("../services");

/**
 * Get all diagnoses for a patient
 * @route GET /api/diagnoses/patient/:patientId
 */
const getDiagnosesByPatientId = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await diagnosisService.getDiagnosesByPatientId(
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
 * Get diagnosis by ID
 * @route GET /api/diagnoses/:id
 */
const getDiagnosisById = async (req, res) => {
  try {
    const diagnosis = await diagnosisService.getDiagnosisById(req.params.id);

    if (!diagnosis) {
      return res.status(404).json({ message: "Không tìm thấy chẩn đoán" });
    }

    res.status(200).json(diagnosis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new diagnosis
 * @route POST /api/diagnoses
 */
const createDiagnosis = async (req, res) => {
  try {
    // Add doctor ID from authenticated user
    const diagnosisData = {
      ...req.body,
      doctorId: req.user.id,
    };

    const diagnosis = await diagnosisService.createDiagnosis(diagnosisData);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "create_diagnosis",
      "diagnosis",
      diagnosis._id,
      { patientId: diagnosis.patientId }
    );

    res.status(201).json(diagnosis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update a diagnosis
 * @route PUT /api/diagnoses/:id
 */
const updateDiagnosis = async (req, res) => {
  try {
    const diagnosis = await diagnosisService.updateDiagnosis(
      req.params.id,
      req.body
    );

    if (!diagnosis) {
      return res.status(404).json({ message: "Không tìm thấy chẩn đoán" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_diagnosis",
      "diagnosis",
      diagnosis._id,
      { patientId: diagnosis.patientId }
    );

    res.status(200).json(diagnosis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete a diagnosis
 * @route DELETE /api/diagnoses/:id
 */
const deleteDiagnosis = async (req, res) => {
  try {
    const diagnosis = await diagnosisService.getDiagnosisById(req.params.id);

    if (!diagnosis) {
      return res.status(404).json({ message: "Không tìm thấy chẩn đoán" });
    }

    await diagnosisService.deleteDiagnosis(req.params.id);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "delete_diagnosis",
      "diagnosis",
      req.params.id,
      { patientId: diagnosis.patientId }
    );

    res.status(200).json({ message: "Xóa chẩn đoán thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDiagnosesByPatientId,
  getDiagnosisById,
  createDiagnosis,
  updateDiagnosis,
  deleteDiagnosis,
};

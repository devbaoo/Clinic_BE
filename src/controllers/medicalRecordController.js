const { medicalRecordService, activityLogService } = require("../services");

/**
 * Get medical record by patient ID
 * @route GET /api/medical-records/patient/:patientId
 */
const getMedicalRecordByPatientId = async (req, res) => {
  try {
    const medicalRecord =
      await medicalRecordService.getMedicalRecordByPatientId(
        req.params.patientId
      );

    if (!medicalRecord) {
      return res.status(404).json({ message: "Không tìm thấy hồ sơ bệnh" });
    }

    res.status(200).json(medicalRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get medical record by ID
 * @route GET /api/medical-records/:id
 */
const getMedicalRecordById = async (req, res) => {
  try {
    const medicalRecord = await medicalRecordService.getMedicalRecordById(
      req.params.id
    );

    if (!medicalRecord) {
      return res.status(404).json({ message: "Không tìm thấy hồ sơ bệnh" });
    }

    res.status(200).json(medicalRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new medical record
 * @route POST /api/medical-records
 */
const createMedicalRecord = async (req, res) => {
  try {
    const medicalRecord = await medicalRecordService.createMedicalRecord(
      req.body
    );

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "create_medical_record",
      "medical_record",
      medicalRecord._id,
      { patientId: medicalRecord.patientId }
    );

    res.status(201).json(medicalRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update a medical record
 * @route PUT /api/medical-records/:id
 */
const updateMedicalRecord = async (req, res) => {
  try {
    const medicalRecord = await medicalRecordService.updateMedicalRecord(
      req.params.id,
      req.body
    );

    if (!medicalRecord) {
      return res.status(404).json({ message: "Không tìm thấy hồ sơ bệnh" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_medical_record",
      "medical_record",
      medicalRecord._id,
      { patientId: medicalRecord.patientId }
    );

    res.status(200).json(medicalRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete a medical record
 * @route DELETE /api/medical-records/:id
 */
const deleteMedicalRecord = async (req, res) => {
  try {
    const medicalRecord = await medicalRecordService.getMedicalRecordById(
      req.params.id
    );

    if (!medicalRecord) {
      return res.status(404).json({ message: "Không tìm thấy hồ sơ bệnh" });
    }

    await medicalRecordService.deleteMedicalRecord(req.params.id);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "delete_medical_record",
      "medical_record",
      req.params.id,
      { patientId: medicalRecord.patientId }
    );

    res.status(200).json({ message: "Xóa hồ sơ bệnh thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMedicalRecordByPatientId,
  getMedicalRecordById,
  createMedicalRecord,
  updateMedicalRecord,
  deleteMedicalRecord,
};

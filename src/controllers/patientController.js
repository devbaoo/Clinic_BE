const {
  patientService,
  activityLogService,
  medicalRecordService,
} = require("../services");

/**
 * Get all patients
 * @route GET /api/patients
 */
const getAllPatients = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    const result = await patientService.getAllPatients(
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
 * Get patient by ID
 * @route GET /api/patients/:id
 */
const getPatientById = async (req, res) => {
  try {
    const patient = await patientService.getPatientById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Không tìm thấy bệnh nhân" });
    }

    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new patient
 * @route POST /api/patients
 */
const createPatient = async (req, res) => {
  try {
    const patient = await patientService.createPatient(req.body);

    // Create empty medical record for the patient
    await medicalRecordService.createMedicalRecord({
      patientId: patient._id,
    });

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "create_patient",
      "patient",
      patient._id,
      { patientName: patient.name }
    );

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update a patient
 * @route PUT /api/patients/:id
 */
const updatePatient = async (req, res) => {
  try {
    const patient = await patientService.updatePatient(req.params.id, req.body);

    if (!patient) {
      return res.status(404).json({ message: "Không tìm thấy bệnh nhân" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_patient",
      "patient",
      patient._id,
      { patientName: patient.name }
    );

    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete a patient
 * @route DELETE /api/patients/:id
 */
const deletePatient = async (req, res) => {
  try {
    const patient = await patientService.getPatientById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Không tìm thấy bệnh nhân" });
    }

    await patientService.deletePatient(req.params.id);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "delete_patient",
      "patient",
      req.params.id,
      { patientName: patient.name }
    );

    res.status(200).json({ message: "Xóa bệnh nhân thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Search patients
 * @route GET /api/patients/search
 */
const searchPatients = async (req, res) => {
  try {
    const { q, page = 1, limit = 10 } = req.query;

    if (!q) {
      return res.status(400).json({ message: "Thiếu từ khóa tìm kiếm" });
    }

    const result = await patientService.searchPatients(
      q,
      parseInt(page),
      parseInt(limit)
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update patient status
 * @route PATCH /api/patients/:id/status
 */
const updatePatientStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Thiếu trạng thái" });
    }

    const patient = await patientService.updatePatientStatus(
      req.params.id,
      status
    );

    if (!patient) {
      return res.status(404).json({ message: "Không tìm thấy bệnh nhân" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_patient_status",
      "patient",
      patient._id,
      { patientName: patient.name, status }
    );

    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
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

const { body, validationResult } = require("express-validator");

/**
 * Validation result middleware
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  next();
};

/**
 * Patient validation rules
 */
const patientValidationRules = () => {
  return [
    body("name").notEmpty().withMessage("Tên không được để trống"),
    body("phone").notEmpty().withMessage("Số điện thoại không được để trống"),
    body("dob").isDate().withMessage("Ngày sinh không hợp lệ"),
    body("gender")
      .isIn(["Nam", "Nữ", "Khác"])
      .withMessage("Giới tính không hợp lệ"),
    body("address").notEmpty().withMessage("Địa chỉ không được để trống"),
    body("idNumber").notEmpty().withMessage("Số CMND/CCCD không được để trống"),
    body("status")
      .optional()
      .isIn(["Hoạt động", "Tạm dừng", "Mới"])
      .withMessage("Trạng thái không hợp lệ"),
  ];
};

/**
 * User validation rules
 */
const userValidationRules = () => {
  return [
    body("username")
      .notEmpty()
      .withMessage("Tên đăng nhập không được để trống"),
    body("email").isEmail().withMessage("Email không hợp lệ"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Mật khẩu phải có ít nhất 6 ký tự"),
    body("fullName").notEmpty().withMessage("Họ tên không được để trống"),
    body("role")
      .isIn(["admin", "doctor", "nurse", "staff"])
      .withMessage("Vai trò không hợp lệ"),
  ];
};

/**
 * Login validation rules
 */
const loginValidationRules = () => {
  return [
    body("username")
      .notEmpty()
      .withMessage("Tên đăng nhập không được để trống"),
    body("password").notEmpty().withMessage("Mật khẩu không được để trống"),
  ];
};

/**
 * Appointment validation rules
 */
const appointmentValidationRules = () => {
  return [
    body("patientId")
      .notEmpty()
      .withMessage("ID bệnh nhân không được để trống"),
    body("date").isDate().withMessage("Ngày không hợp lệ"),
    body("time").notEmpty().withMessage("Thời gian không được để trống"),
    body("reason").notEmpty().withMessage("Lý do không được để trống"),
    body("doctorId").notEmpty().withMessage("ID bác sĩ không được để trống"),
    body("status")
      .optional()
      .isIn(["Đã xác nhận", "Chờ", "Đang khám", "Đã hoàn thành", "Hủy"])
      .withMessage("Trạng thái không hợp lệ"),
  ];
};

/**
 * Prescription validation rules
 */
const prescriptionValidationRules = () => {
  return [
    body("patientId")
      .notEmpty()
      .withMessage("ID bệnh nhân không được để trống"),
    body("date").optional().isDate().withMessage("Ngày không hợp lệ"),
    body("status")
      .optional()
      .isIn(["Chưa duyệt", "Đã duyệt", "Đã phát hành", "Hủy"])
      .withMessage("Trạng thái không hợp lệ"),
  ];
};

/**
 * Prescription item validation rules
 */
const prescriptionItemValidationRules = () => {
  return [
    body("name").notEmpty().withMessage("Tên thuốc không được để trống"),
    body("dosage").notEmpty().withMessage("Liều lượng không được để trống"),
    body("frequency").notEmpty().withMessage("Tần suất không được để trống"),
    body("duration")
      .notEmpty()
      .withMessage("Thời gian dùng không được để trống"),
  ];
};

/**
 * Diagnosis validation rules
 */
const diagnosisValidationRules = () => {
  return [
    body("medicalRecordId")
      .notEmpty()
      .withMessage("ID hồ sơ bệnh không được để trống"),
    body("patientId")
      .notEmpty()
      .withMessage("ID bệnh nhân không được để trống"),
    body("date").optional().isDate().withMessage("Ngày không hợp lệ"),
    body("diagnosis").notEmpty().withMessage("Chẩn đoán không được để trống"),
    body("treatment")
      .notEmpty()
      .withMessage("Phương pháp điều trị không được để trống"),
  ];
};

module.exports = {
  validate,
  patientValidationRules,
  userValidationRules,
  loginValidationRules,
  appointmentValidationRules,
  prescriptionValidationRules,
  prescriptionItemValidationRules,
  diagnosisValidationRules,
};

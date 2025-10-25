const { protect, admin, doctor, staff } = require("./authMiddleware");
const { notFound, errorHandler } = require("./errorMiddleware");
const {
  validate,
  patientValidationRules,
  userValidationRules,
  loginValidationRules,
  appointmentValidationRules,
  prescriptionValidationRules,
  prescriptionItemValidationRules,
  diagnosisValidationRules,
} = require("./validationMiddleware");

module.exports = {
  protect,
  admin,
  doctor,
  staff,
  notFound,
  errorHandler,
  validate,
  patientValidationRules,
  userValidationRules,
  loginValidationRules,
  appointmentValidationRules,
  prescriptionValidationRules,
  prescriptionItemValidationRules,
  diagnosisValidationRules,
};

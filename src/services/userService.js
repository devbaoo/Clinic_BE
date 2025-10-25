const { User } = require("../models");
const jwt = require("jsonwebtoken");
const config = require("../config");

/**
 * Generate JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
};

/**
 * Register new user
 */
const registerUser = async (userData) => {
  const user = new User(userData);
  await user.save();

  // Return user without password
  const userResponse = user.toObject();
  delete userResponse.password;

  return {
    ...userResponse,
    token: generateToken(user._id),
  };
};

/**
 * Login user
 */
const loginUser = async (username, password) => {
  const user = await User.findOne({ username });

  if (!user || !(await user.matchPassword(password))) {
    return null;
  }

  // Return user without password
  const userResponse = user.toObject();
  delete userResponse.password;

  return {
    ...userResponse,
    token: generateToken(user._id),
  };
};

/**
 * Get all users with pagination
 */
const getAllUsers = async (page = 1, limit = 10, filter = {}) => {
  const skip = (page - 1) * limit;

  const users = await User.find(filter)
    .select("-password")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments(filter);

  return {
    users,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  };
};

/**
 * Get user by ID
 */
const getUserById = async (id) => {
  return await User.findById(id).select("-password");
};

/**
 * Update user
 */
const updateUser = async (id, userData) => {
  // Don't allow role to be updated this way for security
  if (userData.role) {
    delete userData.role;
  }

  return await User.findByIdAndUpdate(id, userData, {
    new: true,
    runValidators: true,
  }).select("-password");
};

/**
 * Update user password
 */
const updatePassword = async (id, currentPassword, newPassword) => {
  const user = await User.findById(id);

  if (!user || !(await user.matchPassword(currentPassword))) {
    return null;
  }

  user.password = newPassword;
  await user.save();

  return { success: true };
};

/**
 * Delete user
 */
const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

/**
 * Get doctors
 */
const getDoctors = async () => {
  return await User.find({ role: "doctor", active: true })
    .select("-password")
    .sort({ fullName: 1 });
};

module.exports = {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  updatePassword,
  deleteUser,
  getDoctors,
  generateToken,
};

const { userService, activityLogService } = require("../services");

/**
 * Register new user
 * @route POST /api/users/register
 * @access Admin
 */
const registerUser = async (req, res) => {
  try {
    const userData = req.body;

    const user = await userService.registerUser(userData);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "register_user",
      "user",
      user._id,
      { username: user.username, role: user.role }
    );

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Login user
 * @route POST /api/users/login
 * @access Public
 */
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập tên đăng nhập và mật khẩu" });
    }

    const user = await userService.loginUser(username, password);

    if (!user) {
      return res
        .status(401)
        .json({ message: "Tên đăng nhập hoặc mật khẩu không đúng" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get all users
 * @route GET /api/users
 * @access Admin
 */
const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, role } = req.query;
    const filter = {};

    if (role) {
      filter.role = role;
    }

    const result = await userService.getAllUsers(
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
 * Get user by ID
 * @route GET /api/users/:id
 * @access Admin
 */
const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update user
 * @route PUT /api/users/:id
 * @access Admin or Self
 */
const updateUser = async (req, res) => {
  try {
    // Check if user is updating themselves or is admin
    if (req.params.id !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Không có quyền thực hiện" });
    }

    const user = await userService.updateUser(req.params.id, req.body);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_user",
      "user",
      user._id,
      { username: user.username }
    );

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update user password
 * @route PATCH /api/users/:id/password
 * @access Self
 */
const updatePassword = async (req, res) => {
  try {
    // Only allow users to update their own password
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ message: "Không có quyền thực hiện" });
    }

    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập mật khẩu hiện tại và mật khẩu mới" });
    }

    const result = await userService.updatePassword(
      req.params.id,
      currentPassword,
      newPassword
    );

    if (!result) {
      return res.status(400).json({ message: "Mật khẩu hiện tại không đúng" });
    }

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "update_password",
      "user",
      req.user.id,
      {}
    );

    res.status(200).json({ message: "Cập nhật mật khẩu thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete user
 * @route DELETE /api/users/:id
 * @access Admin
 */
const deleteUser = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    await userService.deleteUser(req.params.id);

    // Log activity
    await activityLogService.logActivity(
      req.user.id,
      "delete_user",
      "user",
      req.params.id,
      { username: user.username }
    );

    res.status(200).json({ message: "Xóa người dùng thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get doctors
 * @route GET /api/users/doctors
 * @access Any authenticated user
 */
const getDoctors = async (req, res) => {
  try {
    const doctors = await userService.getDoctors();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get current user profile
 * @route GET /api/users/profile
 * @access Any authenticated user
 */
const getUserProfile = async (req, res) => {
  try {
    const user = await userService.getUserById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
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
  getUserProfile,
};

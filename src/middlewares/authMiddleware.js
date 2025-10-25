const jwt = require("jsonwebtoken");
const { User } = require("../models");
const config = require("../config");

/**
 * Protect routes - Authentication middleware
 */
const protect = async (req, res, next) => {
  let token;

  // Check for token in headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, config.jwtSecret);

      // Get user from token
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res
          .status(401)
          .json({ message: "Không được phép, người dùng không tồn tại" });
      }

      if (!req.user.active) {
        return res.status(401).json({ message: "Tài khoản đã bị vô hiệu hóa" });
      }

      next();
    } catch (error) {
      res.status(401).json({ message: "Không được phép, token không hợp lệ" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Không được phép, không có token" });
  }
};

/**
 * Admin middleware
 */
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res
      .status(403)
      .json({ message: "Không được phép, chỉ admin mới có quyền" });
  }
};

/**
 * Doctor middleware
 */
const doctor = (req, res, next) => {
  if (req.user && (req.user.role === "doctor" || req.user.role === "admin")) {
    next();
  } else {
    res
      .status(403)
      .json({ message: "Không được phép, chỉ bác sĩ mới có quyền" });
  }
};

/**
 * Staff middleware (includes doctor, nurse, staff, admin)
 */
const staff = (req, res, next) => {
  if (
    req.user &&
    ["admin", "doctor", "nurse", "staff"].includes(req.user.role)
  ) {
    next();
  } else {
    res
      .status(403)
      .json({ message: "Không được phép, chỉ nhân viên mới có quyền" });
  }
};

module.exports = {
  protect,
  admin,
  doctor,
  staff,
};

const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

module.exports = {
  port: process.env.PORT || 5000,
  mongoURI: process.env.MONGODB_URI || "mongodb://localhost:27017/clinic",
  jwtSecret: process.env.JWT_SECRET || "your_jwt_secret_key",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  nodeEnv: process.env.NODE_ENV || "development",
};

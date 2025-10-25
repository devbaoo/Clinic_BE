const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const routes = require("./routes");
const { notFound, errorHandler } = require("./middlewares/errorMiddleware");
const config = require("./config");

// Initialize Express
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

// Logging in development mode
if (config.nodeEnv === "development") {
  app.use(morgan("dev"));
}

// Welcome route
app.get("/", (req, res) => {
  res.json({ message: "Chào mừng đến với API Clinic Management" });
});

// API Routes
app.use(routes);

// Error Handling Middlewares
app.use(notFound);
app.use(errorHandler);

module.exports = app;

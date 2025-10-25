const mongoose = require("mongoose");

const statSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    totalPatients: {
      type: Number,
      default: 0,
    },
    activePatients: {
      type: Number,
      default: 0,
    },
    pausedPatients: {
      type: Number,
      default: 0,
    },
    newPatients: {
      type: Number,
      default: 0,
    },
    appointmentsToday: {
      type: Number,
      default: 0,
    },
    completedAppointments: {
      type: Number,
      default: 0,
    },
    pendingAppointments: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Stat", statSchema);

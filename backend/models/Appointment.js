const mongoose = require("mongoose");

module.exports = mongoose.model("Appointment",
  new mongoose.Schema({
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    date: String,
    time: String,
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending"
    }
  }, { timestamps: true })
);

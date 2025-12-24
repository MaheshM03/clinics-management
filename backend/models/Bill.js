const mongoose = require("mongoose");

module.exports = mongoose.model("Bill",
  new mongoose.Schema({
    appointmentId: mongoose.Schema.Types.ObjectId,
    patientId: mongoose.Schema.Types.ObjectId,
    amount: Number,
    paid: { type: Boolean, default: false }
  }, { timestamps: true })
);

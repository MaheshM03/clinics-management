const mongoose = require("mongoose");

module.exports = mongoose.model("Prescription",
  new mongoose.Schema({
    appointmentId: mongoose.Schema.Types.ObjectId,
    doctorId: mongoose.Schema.Types.ObjectId,
    patientId: mongoose.Schema.Types.ObjectId,
    diagnosis: String,
    medicines: [{ name: String, dosage: String, duration: String }]
  }, { timestamps: true })
);

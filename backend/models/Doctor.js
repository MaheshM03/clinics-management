const mongoose = require("mongoose");

module.exports = mongoose.model("Doctor",
  new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    specialization: String,
    fees: Number
  }, { timestamps: true })
);

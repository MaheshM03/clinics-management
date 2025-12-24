const Patient = require("../models/Patient");

exports.createPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.find().populate("userId", "name email");
    res.json(patients);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

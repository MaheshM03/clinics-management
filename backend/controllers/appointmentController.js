const Appointment = require("../models/Appointment");

exports.createAppointment = async (req, res) => {
  try {
    const appointment = { id: Appointment.length + 1, ...req.body };
    Appointment.push(appointment);
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    res.json(Appointment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const appointment = Appointment.find(a => a.id == req.params.id);
    if (!appointment) return res.status(404).json({ msg: "Appointment not found" });
    appointment.status = req.body.status;
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

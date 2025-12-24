const express = require("express");
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  updateStatus
} = require("../controllers/appointmentController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Patient & Receptionist can book appointments
router.post(
  "/",
  auth,
  role("patient", "receptionist"),
  createAppointment
);

// Admin, Doctor, Receptionist can view appointments
router.get(
  "/",
  auth,
  role("admin", "doctor", "receptionist"),
  getAppointments
);

// Doctor & Receptionist can update status
router.put(
  "/:id",
  auth,
  role("doctor", "receptionist"),
  updateStatus
);

module.exports = router;

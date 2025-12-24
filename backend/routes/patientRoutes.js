const express = require("express");
const router = express.Router();
const {
  createPatient,
  getPatients
} = require("../controllers/patientController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Receptionist & Admin can add patients
router.post("/", auth, role("receptionist", "admin"), createPatient);

// Admin, Doctor, Receptionist can view patients
router.get("/", auth, role("admin", "doctor", "receptionist"), getPatients);

module.exports = router;

const express = require("express");
const router = express.Router();
console.log("doctorRoutes loaded");
const {
  createDoctor,
  getDoctors
} = require("../controllers/doctorController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Admin can add doctors
router.post("/", auth, role("admin"), createDoctor);

// Admin, Doctor, Receptionist can view doctors
router.get("/", auth, role("admin", "doctor", "receptionist"), getDoctors);

module.exports = router;

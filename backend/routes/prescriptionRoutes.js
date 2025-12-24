const express = require("express");
const router = express.Router();
const {
  createPrescription,
  getPrescriptionsByPatient,
  downloadPDF
} = require("../controllers/prescriptionController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Doctor creates prescription
router.post(
  "/",
  auth,
  role("doctor"),
  createPrescription
);

// Patient views own prescriptions
router.get(
  "/",
  auth,
  role("patient"),
  getPrescriptionsByPatient
);

// Patient downloads prescription PDF
router.get(
  "/pdf",
  auth,
  role("patient"),
  downloadPDF
);

module.exports = router;

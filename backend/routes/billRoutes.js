const express = require("express");
const router = express.Router();
const {
  createBill,
  getBills,
  markPaid
} = require("../controllers/billController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Receptionist creates bill
router.post(
  "/",
  auth,
  role("receptionist"),
  createBill
);

// Admin & Receptionist view bills
router.get(
  "/",
  auth,
  role("admin", "receptionist"),
  getBills
);

// Receptionist marks bill as paid
router.put(
  "/:id/pay",
  auth,
  role("receptionist"),
  markPaid
);

module.exports = router;

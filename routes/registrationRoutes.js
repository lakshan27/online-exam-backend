const express = require("express");
const router = express.Router();
const {
  registerExam,
  getMyRegistrations,
} = require("../controllers/registrationController");

const { protect } = require("../middleware/authMiddleware");

// student registers
router.post("/", protect, registerExam);

// student views registrations
router.get("/my", protect, getMyRegistrations);

module.exports = router;
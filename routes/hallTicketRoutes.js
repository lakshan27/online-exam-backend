const express = require("express");
const router = express.Router();
const { generateHallTicket } = require("../controllers/hallTicketController");
const { protect } = require("../middleware/authMiddleware");

router.get("/:registrationId", protect, generateHallTicket);

module.exports = router;
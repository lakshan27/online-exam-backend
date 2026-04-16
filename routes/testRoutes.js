const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/student", protect, (req, res) => {
  res.json({ message: "Student Dashboard Access" });
});

router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({ message: "Admin Dashboard Access" });
});

module.exports = router;
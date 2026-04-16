const express = require("express");
const router = express.Router();

const {
  createExam,
  getExams,
  deleteExam,
  updateExam,
  getExamWithStats,
} = require("../controllers/examController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/admin/stats", protect, adminOnly, getExamWithStats);

router.put("/:id", protect, adminOnly, updateExam);

// Admin creates exam
router.post("/", protect, adminOnly, createExam);

// Delete exam (admin)
router.delete("/:id", protect, adminOnly, deleteExam);

// Everyone can view exams
router.get("/", protect, getExams);

module.exports = router;
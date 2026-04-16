const Exam = require("../models/Exam");

// CREATE EXAM (ADMIN)
exports.createExam = async (req, res) => {
  try {
    const { title, description, date, duration, startTime, endTime } = req.body;
    const exam = await Exam.create({
      title,
      description,
      date,
      duration,
      startTime,
      endTime,
      createdBy: req.user.id,
    });

    res.status(201).json(exam);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL EXAMS
exports.getExams = async (req, res) => {
  try {
    const exams = await Exam.find().populate("createdBy", "name email");
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);

    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }

    res.json({ message: "Exam deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.updateExam = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      date,
      duration,
      startTime,
      endTime,
    } = req.body;

    const exam = await Exam.findById(id);

    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }

    exam.title = title || exam.title;
    exam.description = description || exam.description;
    exam.date = date || exam.date;
    exam.duration = duration || exam.duration;
    exam.startTime = startTime || exam.startTime;
    exam.endTime = endTime || exam.endTime;

    await exam.save();

    res.json({ message: "Exam updated successfully", exam });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.getExamWithStats = async (req, res) => {
  try {
    const exams = await Exam.find();

    const result = await Promise.all(
      exams.map(async (exam) => {
        const count = await require("../models/Registration").countDocuments({
          exam: exam._id,
        });

        return {
          ...exam.toObject(),
          registeredStudents: count,
        };
      })
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// module.exports = {
 // createExam,
  //getExams,
  //deleteExam,
//};
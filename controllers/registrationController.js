const Registration = require("../models/Registration");

// REGISTER FOR EXAM (STUDENT)
exports.registerExam = async (req, res) => {
  try {
    const { examId } = req.body;

    // prevent duplicate registration
    const alreadyRegistered = await Registration.findOne({
      student: req.user.id,
      exam: examId,
    });

    if (alreadyRegistered) {
      return res.status(400).json({ message: "Already registered" });
    }

    const registration = await Registration.create({
      student: req.user.id,
      exam: examId,
    });

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET MY REGISTERED EXAMS
exports.getMyRegistrations = async (req, res) => {
  try {
    const data = await Registration.find({ student: req.user.id })
      .populate("exam");

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
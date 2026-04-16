const Registration = require("../models/Registration");

// GENERATE HALL TICKET
exports.generateHallTicket = async (req, res) => {
  try {
    const { registrationId } = req.params;

    const registration = await Registration.findById(registrationId)
      .populate("student", "name email")
      .populate("exam");

    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    // check if already generated
    if (!registration.hallTicketNumber) {
      const uniqueNumber = "HT-" + Date.now();

      registration.hallTicketNumber = uniqueNumber;
      await registration.save();
    }

    res.json({
      hallTicketNumber: registration.hallTicketNumber,
      studentName: registration.student.name,
      email: registration.student.email,
      examTitle: registration.exam.title,
      examDate: registration.exam.date,
      duration: registration.exam.duration,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
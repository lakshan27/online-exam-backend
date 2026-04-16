const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    exam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },
    status: {
      type: String,
      default: "registered",
    },
    hallTicketNumber: {
  type: String,
},
  },
  { timestamps: true }
  
);

module.exports = mongoose.model("Registration", registrationSchema);
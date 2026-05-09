const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({

  // 👨‍⚕️ Doctor Name
  doctor: {
    type: String,
    required: true
  },

  // 📅 Date
  date: {
    type: String
  },

  // 🟢 Present / 🔴 Absent
  status: {
    type: String,
    default: "Present"
  }

});

module.exports = mongoose.model("Attendance", attendanceSchema);
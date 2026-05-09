const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({

  // 👤 Patient Name
  patient: {
    type: String,
    required: true
  },

  // 📞 Phone
  number: {
    type: String
  },

  // 🎂 Age
  age: {
    type: String
  },

  // 🏠 Address
  address: {
    type: String
  },

  // 👨‍⚕️ Doctor
  doctor: {
    type: String
  },

  // 📅 Appointment Date
  date: {
    type: String
  }

});

module.exports = mongoose.model("Patient", patientSchema);
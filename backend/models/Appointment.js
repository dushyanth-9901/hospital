const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patient: String,
  number: String,
  age: String,
  address: String,
  doctor: String,
  role: String,
  date: String,
  time: String,
  status: String
});

module.exports = mongoose.model("Appointment", appointmentSchema);
require("./config/db");

const express = require("express");
const cors = require("cors");

const app = express();


// 🔥 ROUTES
const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const adminRoutes = require("./routes/adminRoutes");


// 🔥 MIDDLEWARE
app.use(cors());
app.use(express.json());


// ======================================================
// ✅ API ROUTES
// ======================================================

// 👨‍⚕️ DOCTORS
app.use("/doctors", doctorRoutes);

// 👤 PATIENTS
app.use("/patients", patientRoutes);

// 📅 APPOINTMENTS
app.use("/appointments", appointmentRoutes);

// 📋 ATTENDANCE
app.use("/attendance", attendanceRoutes);

// 👑 ADMIN
app.use("/admin", adminRoutes);


// ======================================================
// 🚀 SERVER
// ======================================================
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
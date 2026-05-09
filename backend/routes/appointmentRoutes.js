const express = require("express");

const router = express.Router();

const {
  getAppointments,
  addAppointment,
  deleteAppointment,
  cancelAppointment,
  completeAppointment
} = require("../controllers/appointmentController");


// ✅ GET APPOINTMENTS
router.get("/", getAppointments);


// ✅ ADD APPOINTMENT
router.post("/", addAppointment);


// ❌ DELETE APPOINTMENT
router.delete("/:id", deleteAppointment);


// 🚫 CANCEL APPOINTMENT
router.put("/cancel/:id", cancelAppointment);


// ✅ COMPLETE APPOINTMENT
router.put("/complete/:id", completeAppointment);


module.exports = router;    
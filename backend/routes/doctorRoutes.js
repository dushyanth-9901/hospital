const express = require("express");

const router = express.Router();

const {
  getDoctors,
  addDoctor,
  deleteDoctor,
  updateAttendance
} = require("../controllers/doctorController");


// ✅ GET ALL DOCTORS
router.get("/", getDoctors);


// ✅ ADD DOCTOR
router.post("/", addDoctor);


// ❌ DELETE DOCTOR
router.delete("/:id", deleteDoctor);


// 🔄 UPDATE ATTENDANCE
router.put("/:id", updateAttendance);


module.exports = router;
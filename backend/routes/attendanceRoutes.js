const express = require("express");

const router = express.Router();

const {
  getAttendance,
  addAttendance
} = require("../controllers/attendanceController");


// ✅ GET ATTENDANCE
router.get("/", getAttendance);


// ✅ ADD ATTENDANCE
router.post("/", addAttendance);


module.exports = router;
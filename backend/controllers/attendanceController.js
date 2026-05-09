const Attendance = require("../models/Attendance");


// ✅ GET ATTENDANCE
const getAttendance = async (req, res) => {

  try {

    const attendance = await Attendance.find();

    res.json(attendance);

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ✅ ADD ATTENDANCE
const addAttendance = async (req, res) => {

  try {

    const newAttendance = new Attendance(req.body);

    await newAttendance.save();

    const attendance = await Attendance.find();

    res.json({
      success: true,
      data: attendance
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  getAttendance,
  addAttendance
};
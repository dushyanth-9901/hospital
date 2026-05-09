const Doctor = require("../models/Doctor");


// ✅ GET ALL DOCTORS
const getDoctors = async (req, res) => {

  try {

    const doctors = await Doctor.find();

    res.json(doctors);

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ✅ ADD DOCTOR
const addDoctor = async (req, res) => {

  try {

    const newDoctor = new Doctor(req.body);

    await newDoctor.save();

    const doctors = await Doctor.find();

    res.json({
      success: true,
      data: doctors
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ❌ DELETE DOCTOR
const deleteDoctor = async (req, res) => {

  try {

    await Doctor.findByIdAndDelete(req.params.id);

    const doctors = await Doctor.find();

    res.json({
      success: true,
      data: doctors
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// 🔄 UPDATE ATTENDANCE
const updateAttendance = async (req, res) => {

  try {

    await Doctor.findByIdAndUpdate(req.params.id, {
      attendance: req.body.attendance
    });

    const doctors = await Doctor.find();

    res.json({
      success: true,
      data: doctors
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  getDoctors,
  addDoctor,
  deleteDoctor,
  updateAttendance
};
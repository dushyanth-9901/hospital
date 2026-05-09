const Appointment = require("../models/Appointment");


// ✅ GET APPOINTMENTS
const getAppointments = async (req, res) => {

  try {

    const appointments = await Appointment.find();

    res.json(appointments);

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ✅ ADD APPOINTMENT
const addAppointment = async (req, res) => {

  try {

    const newAppointment = new Appointment(req.body);

    await newAppointment.save();

    const appointments = await Appointment.find();

    res.json({
      success: true,
      data: appointments
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ❌ DELETE APPOINTMENT
const deleteAppointment = async (req, res) => {

  try {

    await Appointment.findByIdAndDelete(req.params.id);

    const appointments = await Appointment.find();

    res.json({
      success: true,
      data: appointments
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// 🚫 CANCEL APPOINTMENT
const cancelAppointment = async (req, res) => {

  try {

    await Appointment.findByIdAndUpdate(req.params.id, {
      status: "Canceled"
    });

    const appointments = await Appointment.find();

    res.json({
      success: true,
      data: appointments
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ✅ COMPLETE APPOINTMENT
const completeAppointment = async (req, res) => {

  try {

    await Appointment.findByIdAndUpdate(req.params.id, {
      status: "Completed"
    });

    const appointments = await Appointment.find();

    res.json({
      success: true,
      data: appointments
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  getAppointments,
  addAppointment,
  deleteAppointment,
  cancelAppointment,
  completeAppointment
};
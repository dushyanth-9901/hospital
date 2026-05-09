const Patient = require("../models/Patient");


// ✅ GET PATIENTS
const getPatients = async (req, res) => {

  try {

    const patients = await Patient.find();

    res.json(patients);

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ✅ ADD PATIENT
const addPatient = async (req, res) => {

  try {

    const newPatient = new Patient(req.body);

    await newPatient.save();

    const patients = await Patient.find();

    res.json({
      success: true,
      data: patients
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// ❌ DELETE PATIENT
const deletePatient = async (req, res) => {

  try {

    await Patient.findByIdAndDelete(req.params.id);

    const patients = await Patient.find();

    res.json({
      success: true,
      data: patients
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  getPatients,
  addPatient,
  deletePatient
};
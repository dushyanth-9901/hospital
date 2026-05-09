const express = require("express");

const router = express.Router();

const {
  getPatients,
  addPatient,
  deletePatient
} = require("../controllers/patientController");


// ✅ GET PATIENTS
router.get("/", getPatients);


// ✅ ADD PATIENT
router.post("/", addPatient);


// ❌ DELETE PATIENT
router.delete("/:id", deletePatient);


module.exports = router;
import { useState, useEffect } from "react";
import doctors from "../data/doctors";

function Appointments() {
  // 🔥 PATIENT DATA
  const [patient, setPatient] = useState("");
  const [number, setNumber] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");

  // 🔥 DOCTOR FILTER
  const [role, setRole] = useState("");
  const [doctor, setDoctor] = useState("");

  // 🔥 DATE & TIME
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // 🔥 BACKEND DATA
  const [appointments, setAppointments] = useState([]);

  // =====================================================
  // ✅ GET DATA FROM BACKEND
  // =====================================================
  useEffect(() => {
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => setAppointments(data));
  }, []);

  // 🎯 ROLES
  const roles = [
    "General Physician","Cardiologist","Dermatologist","Pediatrician",
    "Orthopedic","Neurologist","ENT Specialist","Gynecologist",
    "Ophthalmologist","Dentist","Psychiatrist","Oncologist",
    "Urologist","Gastroenterologist","Pulmonologist","Endocrinologist",
    "Nephrologist","Radiologist","Surgeon","Physiotherapist"
  ];

  // 🔍 FILTER DOCTORS
  const filteredDoctors = doctors.filter((d) => d.type === role);

  // ⏰ TIME SLOTS
  const timeSlots = [
    "09:00 AM","10:00 AM","11:00 AM",
    "12:00 PM","01:00 PM","02:00 PM",
    "03:00 PM","04:00 PM","05:00 PM"
  ];

  // =====================================================
  // ✅ BOOK APPOINTMENT
  // =====================================================
  const add = () => {
    if (!patient || !number || !age || !address || !role || !doctor || !date || !time) {
      alert("Fill all fields");
      return;
    }

    const newApp = {
      patient,
      number,
      age,
      address,
      doctor,
      role,
      date,
      time,
      status: "Active"
    };

    fetch("http://localhost:5000/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newApp)
    })
      .then((res) => res.json())
      .then((data) => setAppointments(data.data));

    alert("Appointment Booked ✅");

    // reset
    setPatient("");
    setNumber("");
    setAge("");
    setAddress("");
    setDoctor("");
    setRole("");
    setDate("");
    setTime("");
  };

  // =====================================================
  // ❌ DELETE (using _id)
  // =====================================================
  const deleteAppointment = (id) => {
    fetch(`http://localhost:5000/appointments/${id}`, {
      method: "DELETE"
    })
      .then((res) => res.json())
      .then((data) => setAppointments(data.data));
  };

  // =====================================================
  // 🚫 CANCEL (using _id)
  // =====================================================
  const cancelAppointment = (id) => {
    fetch(`http://localhost:5000/appointments/${id}`, {
      method: "PUT"
    })
      .then((res) => res.json())
      .then((data) => setAppointments(data.data));
  };

  return (
    <div className="appointment-wrapper">
      <div className="appointment-card">

        <h2>Book Appointment 🏥</h2>

        {/* 👤 PATIENT */}
        <p className="section-title">Patient Details</p>

        <input className="form-input" placeholder="Full Name"
          value={patient} onChange={(e) => setPatient(e.target.value)} />

        <input className="form-input" placeholder="Phone Number"
          value={number} onChange={(e) => setNumber(e.target.value)} />

        <input className="form-input" placeholder="Age"
          value={age} onChange={(e) => setAge(e.target.value)} />

        <input className="form-input" placeholder="Address"
          value={address} onChange={(e) => setAddress(e.target.value)} />

        {/* 🩺 DOCTOR */}
        <p className="section-title">Doctor Selection</p>

        <select className="form-input" value={role}
          onChange={(e) => setRole(e.target.value)}>
          <option value="">Select Specialization</option>
          {roles.map((r, i) => <option key={i}>{r}</option>)}
        </select>

        <select className="form-input" value={doctor}
          onChange={(e) => setDoctor(e.target.value)}>
          <option value="">Select Doctor</option>
          {filteredDoctors.map((d) => (
            <option key={d.id}>{d.name}</option>
          ))}
        </select>

        {/* 📅 DATE */}
        <p className="section-title">Select Date</p>
        <input type="date" className="form-input"
          value={date} onChange={(e) => setDate(e.target.value)} />

        {/* ⏰ TIME */}
        <p className="section-title">Select Time</p>
        <div className="slot-container">
          {timeSlots.map((t, i) => (
            <button key={i}
              onClick={() => setTime(t)}
              className={`slot-btn ${time === t ? "slot-selected" : ""}`}>
              {t}
            </button>
          ))}
        </div>

        {/* 🔥 BOOK */}
        <button className="book-btn" onClick={add}>
          Book Appointment
        </button>

        {/* ===================================================== */}
        {/* 📋 APPOINTMENT LIST */}
        {/* ===================================================== */}
        <h3 style={{ marginTop: "30px" }}>Appointments List</h3>

        {appointments.length === 0 ? (
          <p>No Appointments</p>
        ) : (
          appointments.map((a) => (
            <div key={a._id} className="appointment-item">

              <div>
                Patient Name: <strong>{a.patient}</strong> ({a.age}) <br />
                {a.doctor} - {a.date} - {a.time}
              </div>

              <div>
                <span className={`status ${a.status === "Canceled" ? "red" : "green"}`}>
                  {a.status}
                </span>

                <button
                  className="cancel-btn"
                  onClick={() => cancelAppointment(a._id)}
                >
                  Cancel
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteAppointment(a._id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Appointments;
import { useEffect, useState } from "react";
import "../../styles/admin.css";

function AdminStats() {

  // 🔥 STATES
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);




  // =====================================================
  // 🔥 FETCH DATA
  // =====================================================

  useEffect(() => {

    // 📅 APPOINTMENTS
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setAppointments(data);
        }

        else if (Array.isArray(data.data)) {
          setAppointments(data.data);
        }

      });



    // 👨‍⚕️ DOCTORS
    fetch("http://localhost:5000/doctors")
      .then((res) => res.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setDoctors(data);
        }

        else if (Array.isArray(data.data)) {
          setDoctors(data.data);
        }

      });



    // 👤 PATIENTS
    fetch("http://localhost:5000/patients")
      .then((res) => res.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setPatients(data);
        }

        else if (Array.isArray(data.data)) {
          setPatients(data.data);
        }

      });

  }, []);




  // =====================================================
  // 🔥 COUNTS
  // =====================================================

  const totalDoctors = doctors.length;

  const totalPatients = patients.length;

  const totalAppointments = appointments.length;

  const completedAppointments = appointments.filter(
    (a) => a.status === "Completed"
  ).length;

  const canceledAppointments = appointments.filter(
    (a) => a.status === "Canceled"
  ).length;

  const activeAppointments = appointments.filter(
    (a) => a.status === "Active"
  ).length;




  // =====================================================
  // 🎯 UI
  // =====================================================

  return (

    <div className="admin-page">

      {/* 🔥 HEADER */}
      <div className="admin-header-box">

        <h1>Hospital Statistics 📊</h1>

        <p>
          Hospital Performance & Analytics
        </p>

      </div>



      {/* 🔥 STATS GRID */}

      <div className="stats-grid">

        <div className="stats-card">
          <h2>Total Doctors</h2>
          <h1>{totalDoctors}</h1>
        </div>

        <div className="stats-card">
          <h2>Total Patients</h2>
          <h1>{totalPatients}</h1>
        </div>

        <div className="stats-card">
          <h2>Total Appointments</h2>
          <h1>{totalAppointments}</h1>
        </div>

        <div className="stats-card">
          <h2>Completed</h2>
          <h1 style={{ color: "green" }}>
            {completedAppointments}
          </h1>
        </div>

        <div className="stats-card">
          <h2>Canceled</h2>
          <h1 style={{ color: "red" }}>
            {canceledAppointments}
          </h1>
        </div>

        <div className="stats-card">
          <h2>Active</h2>
          <h1 style={{ color: "#2563eb" }}>
            {activeAppointments}
          </h1>
        </div>

      </div>

    </div>

  );

}

export default AdminStats;
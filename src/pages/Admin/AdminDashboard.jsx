import { useEffect, useState } from "react";

function AdminDashboard() {

  // =====================================================
  // 🔥 STATES
  // =====================================================

  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // =====================================================
  // 🔥 FETCH DATA
  // =====================================================

  useEffect(() => {

    // 👨‍⚕️ GET DOCTORS
    fetch("http://localhost:5000/doctors")
      .then((res) => res.json())
      .then((data) => {

        // ✅ HANDLE ARRAY RESPONSE
        if (Array.isArray(data)) {
          setDoctors(data);
        }

        // ✅ HANDLE OBJECT RESPONSE
        else if (Array.isArray(data.data)) {
          setDoctors(data.data);
        }

        else {
          setDoctors([]);
        }

      });


    // 👤 GET PATIENTS
    fetch("http://localhost:5000/patients")
      .then((res) => res.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setPatients(data);
        }

        else if (Array.isArray(data.data)) {
          setPatients(data.data);
        }

        else {
          setPatients([]);
        }

      });


    // 📅 GET APPOINTMENTS
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setAppointments(data);
        }

        else if (Array.isArray(data.data)) {
          setAppointments(data.data);
        }

        else {
          setAppointments([]);
        }

      });

  }, []);


  // =====================================================
  // 🔥 STATS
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

  const presentDoctors = doctors.filter(
    (d) => d.attendance === "Present"
  ).length;

  const absentDoctors = doctors.filter(
    (d) => d.attendance === "Absent"
  ).length;


  // =====================================================
  // 🎯 UI
  // =====================================================

  return (

    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        minHeight: "100vh"
      }}
    >

      {/* ================================================= */}
      {/* 🔥 HEADER */}
      {/* ================================================= */}

      <div
        style={{
          background: "linear-gradient(to right, #2563eb, #1e3a8a)",
          padding: "30px",
          borderRadius: "20px",
          color: "white",
          marginBottom: "30px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
        }}
      >

        <h1 style={{ margin: 0 }}>
          Hospital Admin Dashboard 👑
        </h1>

        <p style={{ marginTop: "10px" }}>
          Manage Doctors, Patients & Appointments
        </p>

      </div>


      {/* ================================================= */}
      {/* 🔥 STATS CARDS */}
      {/* ================================================= */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "40px"
        }}
      >

        {/* 👨‍⚕️ */}
        <div style={cardStyle}>
          <h3>Total Doctors</h3>
          <h1>{totalDoctors}</h1>
        </div>

        {/* 👤 */}
        <div style={cardStyle}>
          <h3>Total Patients</h3>
          <h1>{totalPatients}</h1>
        </div>

        {/* 📅 */}
        <div style={cardStyle}>
          <h3>Total Appointments</h3>
          <h1>{totalAppointments}</h1>
        </div>

        {/* ✅ */}
        <div style={cardStyle}>
          <h3>Completed</h3>
          <h1 style={{ color: "green" }}>
            {completedAppointments}
          </h1>
        </div>

        {/* 🚫 */}
        <div style={cardStyle}>
          <h3>Canceled</h3>
          <h1 style={{ color: "red" }}>
            {canceledAppointments}
          </h1>
        </div>

        {/* 🔵 */}
        <div style={cardStyle}>
          <h3>Active</h3>
          <h1 style={{ color: "#2563eb" }}>
            {activeAppointments}
          </h1>
        </div>

        {/* 🟢 */}
        <div style={cardStyle}>
          <h3>Present Doctors</h3>
          <h1 style={{ color: "green" }}>
            {presentDoctors}
          </h1>
        </div>

        {/* 🔴 */}
        <div style={cardStyle}>
          <h3>Absent Doctors</h3>
          <h1 style={{ color: "red" }}>
            {absentDoctors}
          </h1>
        </div>

      </div>


      {/* ================================================= */}
      {/* 🔥 APPOINTMENTS TABLE */}
      {/* ================================================= */}

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.1)"
        }}
      >

        <h2
          style={{
            marginBottom: "20px"
          }}
        >
          Recent Appointments 📅
        </h2>

        <div style={{ overflowX: "auto" }}>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >

            <thead>

              <tr
                style={{
                  background: "#2563eb",
                  color: "white"
                }}
              >

                <th style={tableHead}>Patient</th>
                <th style={tableHead}>Doctor</th>
                <th style={tableHead}>Date</th>
                <th style={tableHead}>Time</th>
                <th style={tableHead}>Status</th>

              </tr>

            </thead>

            <tbody>

              {appointments.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    style={{
                      padding: "20px",
                      textAlign: "center"
                    }}
                  >
                    No Appointments Found
                  </td>

                </tr>

              ) : (

                appointments.map((a) => (

                  <tr key={a._id}>

                    <td style={tableData}>
                      {a.patient}
                    </td>

                    <td style={tableData}>
                      {a.doctor}
                    </td>

                    <td style={tableData}>
                      {a.date}
                    </td>

                    <td style={tableData}>
                      {a.time}
                    </td>

                    <td
                      style={{
                        ...tableData,
                        fontWeight: "bold",
                        color:
                          a.status === "Canceled"
                            ? "red"
                            : a.status === "Completed"
                            ? "green"
                            : "#2563eb"
                      }}
                    >
                      {a.status}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}


// =====================================================
// 🎨 CARD STYLE
// =====================================================

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "20px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  textAlign: "center"
};


// =====================================================
// 🎨 TABLE STYLES
// =====================================================

const tableHead = {
  padding: "15px"
};

const tableData = {
  padding: "15px",
  borderBottom: "1px solid #ddd",
  textAlign: "center"
};


export default AdminDashboard;
import { useEffect, useState } from "react";
import "../../styles/admin.css";

function AdminAttendance() {

  // 🔥 STATES
  const [doctors, setDoctors] = useState([]);



  // =====================================================
  // 🔥 GET DOCTORS
  // =====================================================

  useEffect(() => {

    fetch("http://localhost:5000/doctors")
      .then((res) => res.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setDoctors(data);
        }

        else if (Array.isArray(data.data)) {
          setDoctors(data.data);
        }

        else {
          setDoctors([]);
        }

      });

  }, []);




  // =====================================================
  // 🔄 TOGGLE ATTENDANCE
  // =====================================================

  const toggleAttendance = (doctor) => {

    const newAttendance =
      doctor.attendance === "Present"
        ? "Absent"
        : "Present";

    fetch(`http://localhost:5000/doctors/${doctor._id}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        attendance: newAttendance
      })

    })

      .then((res) => res.json())

      .then((data) => {

        setDoctors(data.data || []);

      });

  };



  // 🔥 COUNTS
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

    <div className="admin-page">

      {/* 🔥 HEADER */}
      <div className="admin-header-box">

        <h1>Doctor Attendance 📅</h1>

        <p>
          Track Present & Absent Doctors
        </p>

      </div>



      {/* 🔥 STATS */}

      <div className="attendance-stats">

        <div className="attendance-card">

          <h2>Present Doctors</h2>

          <h1 style={{ color: "green" }}>
            {presentDoctors}
          </h1>

        </div>



        <div className="attendance-card">

          <h2>Absent Doctors</h2>

          <h1 style={{ color: "red" }}>
            {absentDoctors}
          </h1>

        </div>

      </div>



      {/* 🔥 TABLE */}

      <div className="table-container">

        <table className="admin-table">

          <thead>

            <tr>

              <th>Doctor</th>
              <th>Specialization</th>
              <th>Status</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {doctors.map((doc) => (

              <tr key={doc._id}>

                <td>{doc.name}</td>

                <td>{doc.type}</td>

                <td
                  style={{
                    color:
                      doc.attendance === "Present"
                        ? "green"
                        : "red",

                    fontWeight: "bold"
                  }}
                >

                  {doc.attendance}

                </td>

                <td>

                  <button
                    className="attendance-btn"
                    onClick={() => toggleAttendance(doc)}
                  >

                    Toggle

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default AdminAttendance;
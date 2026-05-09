import { useEffect, useState } from "react";
import "../../styles/admin.css";

function AdminAppointments() {

  // 🔥 STATES
  const [appointments, setAppointments] = useState([]);



  // =====================================================
  // 🔥 GET APPOINTMENTS
  // =====================================================

  useEffect(() => {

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
  // ❌ DELETE
  // =====================================================

  const deleteAppointment = (id) => {

    fetch(`http://localhost:5000/appointments/${id}`, {
      method: "DELETE"
    })

      .then((res) => res.json())

      .then((data) => {

        setAppointments(data.data || []);

      });

  };




  // =====================================================
  // ✅ COMPLETE APPOINTMENT
  // =====================================================

  const completeAppointment = (id) => {

    fetch(`http://localhost:5000/appointments/${id}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        status: "Completed"
      })

    })

      .then((res) => res.json())

      .then((data) => {

        setAppointments(data.data || []);

      });

  };




  // =====================================================
  // 🚫 CANCEL APPOINTMENT
  // =====================================================

  const cancelAppointment = (id) => {

    fetch(`http://localhost:5000/appointments/${id}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        status: "Canceled"
      })

    })

      .then((res) => res.json())

      .then((data) => {

        setAppointments(data.data || []);

      });

  };




  // =====================================================
  // 🎯 UI
  // =====================================================

  return (

    <div className="admin-page">

      {/* 🔥 HEADER */}
      <div className="admin-header-box">

        <h1>Appointments Management 📅</h1>

        <p>
          Manage All Hospital Appointments
        </p>

      </div>



      {/* 🔥 TABLE */}

      <div className="table-container">

        <table className="admin-table">

          <thead>

            <tr>

              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {appointments.length === 0 ? (

              <tr>

                <td colSpan="6">
                  No Appointments Found
                </td>

              </tr>

            ) : (

              appointments.map((a) => (

                <tr key={a._id}>

                  <td>{a.patient}</td>

                  <td>{a.doctor}</td>

                  <td>{a.date}</td>

                  <td>{a.time}</td>

                  <td
                    style={{
                      color:
                        a.status === "Completed"
                          ? "green"
                          : a.status === "Canceled"
                          ? "red"
                          : "#2563eb",

                      fontWeight: "bold"
                    }}
                  >

                    {a.status}

                  </td>

                  <td>

                    <button
                      className="attendance-btn"
                      onClick={() => completeAppointment(a._id)}
                    >

                      Complete

                    </button>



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

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default AdminAppointments;
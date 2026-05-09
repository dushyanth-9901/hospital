import { useEffect, useState } from "react";
import "../../styles/admin.css";

function AdminDoctors() {

  // =====================================================
  // 🔥 STATES
  // =====================================================

  const [doctors, setDoctors] = useState([]);

  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [experience, setExperience] = useState("");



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
  // ➕ ADD DOCTOR
  // =====================================================

  const addDoctor = () => {

    if (!name || !type || !experience) {
      alert("Fill all fields");
      return;
    }

    const newDoctor = {

      name,
      type,
      experience,
      attendance: "Present"

    };

    fetch("http://localhost:5000/doctors", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(newDoctor)

    })

      .then((res) => res.json())

      .then((data) => {

        setDoctors(data.data || []);

      });

    // 🔥 RESET
    setName("");
    setType("");
    setExperience("");

  };



  // =====================================================
  // ❌ DELETE DOCTOR
  // =====================================================

  const deleteDoctor = (id) => {

    fetch(`http://localhost:5000/doctors/${id}`, {

      method: "DELETE"

    })

      .then((res) => res.json())

      .then((data) => {

        setDoctors(data.data || []);

      });

  };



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



  // =====================================================
  // 🎯 UI
  // =====================================================

  return (

    <div className="admin-page">

      {/* ================================================= */}
      {/* 🔥 HEADER */}
      {/* ================================================= */}

      <div className="admin-header-box">

        <h1>Doctors Management 👨‍⚕️</h1>

        <p>
          Add, Delete & Manage Hospital Doctors
        </p>

      </div>



      {/* ================================================= */}
      {/* 🔥 FORM */}
      {/* ================================================= */}

      <div className="admin-form">

        <input
          type="text"
          placeholder="Doctor Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Specialization"
          value={type}
          onChange={(e) => setType(e.target.value)}
        />

        <input
          type="text"
          placeholder="Experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />

        <button onClick={addDoctor}>
          Add Doctor
        </button>

      </div>



      {/* ================================================= */}
      {/* 🔥 DOCTORS GRID */}
      {/* ================================================= */}

      <div className="doctor-grid">

        {doctors.length === 0 ? (

          <h2>No Doctors Found</h2>

        ) : (

          doctors.map((doc) => (

            <div
              key={doc._id}
              className="doctor-card"
            >

              {/* 👨‍⚕️ IMAGE */}
              <img
                src={
                  doc.image ||
                  "https://cdn-icons-png.flaticon.com/512/387/387561.png"
                }
                alt="doctor"
              />



              {/* 📋 DETAILS */}

              <h2>{doc.name}</h2>

              <p>{doc.type}</p>

              <p>
                Experience: {doc.experience}
              </p>



              {/* 🔥 ATTENDANCE */}

              <p
                style={{
                  color:
                    doc.attendance === "Present"
                      ? "green"
                      : "red",

                  fontWeight: "bold"
                }}
              >

                {doc.attendance}

              </p>



              {/* 🔥 BUTTONS */}

              <div className="doctor-buttons">

                <button
                  className="attendance-btn"
                  onClick={() => toggleAttendance(doc)}
                >

                  Toggle Attendance

                </button>



                <button
                  className="delete-btn"
                  onClick={() => deleteDoctor(doc._id)}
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

export default AdminDoctors;
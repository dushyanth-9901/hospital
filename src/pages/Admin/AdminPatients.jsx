import { useEffect, useState } from "react";
import "../../styles/admin.css";

function AdminPatients() {

  // 🔥 STATES
  const [patients, setPatients] = useState([]);

  // =====================================================
  // 🔥 GET PATIENTS
  // =====================================================

  useEffect(() => {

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

  }, []);




  // =====================================================
  // ❌ DELETE PATIENT
  // =====================================================

  const deletePatient = (id) => {

    fetch(`http://localhost:5000/patients/${id}`, {
      method: "DELETE"
    })

      .then((res) => res.json())

      .then((data) => {

        setPatients(data.data || []);

      });

  };




  // =====================================================
  // 🎯 UI
  // =====================================================

  return (

    <div className="admin-page">

      {/* 🔥 HEADER */}
      <div className="admin-header-box">

        <h1>Patients Management 👤</h1>

        <p>
          Manage Hospital Patients
        </p>

      </div>



      {/* 🔥 TABLE */}

      <div className="table-container">

        <table className="admin-table">

          <thead>

            <tr>

              <th>Name</th>
              <th>Phone</th>
              <th>Age</th>
              <th>Address</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {patients.length === 0 ? (

              <tr>

                <td colSpan="5">
                  No Patients Found
                </td>

              </tr>

            ) : (

              patients.map((p) => (

                <tr key={p._id}>

                  <td>{p.patient}</td>
                  <td>{p.number}</td>
                  <td>{p.age}</td>
                  <td>{p.address}</td>

                  <td>

                    <button
                      className="delete-btn"
                      onClick={() => deletePatient(p._id)}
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

export default AdminPatients;
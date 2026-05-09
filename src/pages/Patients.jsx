import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Patients() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);

  // =====================================================
  // ✅ FETCH FROM BACKEND
  // =====================================================
  useEffect(() => {
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => setPatients(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patients 🧑‍🤝‍🧑</h2>

      <div style={{ marginTop: "20px" }}>
        {patients.length === 0 ? (
          <p>No patients yet</p>
        ) : (
          patients.map((p, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "10px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              {/* 👤 BASIC INFO */}
              <div>
                <h4 style={{ margin: 0 }}>{p.patient}</h4>
                <p style={{ margin: 0, color: "gray" }}>
                  {p.number} | {p.age} yrs
                </p>
                <p style={{ margin: 0, color: "#555" }}>
                  Doctor: {p.doctor}
                </p>
              </div>

              {/* 📊 STATUS */}
              <div>
                <span
                  style={{
                    padding: "5px 10px",
                    borderRadius: "6px",
                    background:
                      p.status === "Canceled"
                        ? "#fee2e2"
                        : p.status === "Completed"
                        ? "#d1fae5"
                        : "#e0f2fe",
                    color:
                      p.status === "Canceled"
                        ? "#dc2626"
                        : p.status === "Completed"
                        ? "#059669"
                        : "#2563eb"
                  }}
                >
                  {p.status}
                </span>

                {/* 🔍 VIEW DETAILS */}
                <button
                  onClick={() =>
                    navigate("/patient-details", { state: p })
                  }
                  style={{
                    marginLeft: "10px",
                    padding: "5px 10px",
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  View
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Patients;
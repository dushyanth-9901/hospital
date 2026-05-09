import doctors from "../data/doctors";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Doctors() {
  const navigate = useNavigate();
  const [booked, setBooked] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setBooked(data);
  }, []);

  const isBooked = (doctor, time) => {
    return booked.some(
      (a) => a.doctor === doctor && a.time === time
    );
  };

  const book = (doctor, time) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      navigate("/register", {
        state: { from: "/appointments" }
      });
      return;
    }

    navigate("/appointments", {
      state: { doctor, time }
    });
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Doctors 👨‍⚕️</h2>

      {/* 🔥 GRID CONTAINER */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "20px"
        }}
      >
        {doctors.map((doc) => (
          <div
            key={doc.id}
            style={{
              border: "1px solid #e5e7eb",
              padding: "12px",
              borderRadius: "12px",
              background: "#fff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              textAlign: "center"
            }}
          >
            {/* 👨‍⚕️ IMAGE */}
            <img
              src={doc.image}
              alt={doc.name}
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "10px"
              }}
            />

            {/* 📋 DETAILS */}
            <h3 style={{ margin: "5px 0" }}>{doc.name}</h3>
            <p style={{ margin: "3px 0", color: "#555", fontSize: "14px" }}>
              {doc.type}
            </p>
            <p style={{ margin: "3px 0", color: "gray", fontSize: "13px" }}>
              {doc.experience}
            </p>

            {/* ⏰ SLOTS */}
            <div style={{ marginTop: "10px" }}>
              <p
                style={{
                  fontWeight: "bold",
                  color: "#2563eb",
                  fontSize: "13px"
                }}
              >
                Book time:
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
                {doc.slots.map((time, i) => {
                  const bookedSlot = isBooked(doc.name, time);

                  return (
                    <button
                      key={i}
                      onClick={() => book(doc.name, time)}
                      disabled={bookedSlot}
                      style={{
                        margin: "4px",
                        background: bookedSlot ? "#ef4444" : "#22c55e",
                        color: "white",
                        padding: "4px 8px",
                        border: "none",
                        borderRadius: "5px",
                        fontSize: "12px",
                        cursor: bookedSlot ? "not-allowed" : "pointer"
                      }}
                    >
                      {bookedSlot ? "Booked" : time}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;
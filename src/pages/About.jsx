function About() {
  return (
    <div style={{ padding: "20px" }}>
      
      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1>🏥 About ABD Hospital</h1>
        <p style={{ color: "gray" }}>
          Providing quality healthcare with modern technology
        </p>
      </div>

      {/* ABOUT SECTION */}
      <div style={card}
       style={box}
             onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }>
        <h2>Who We Are</h2>
        <p>
          ABD Hospital is a digital healthcare management system designed to
          make hospital operations simple and efficient. Patients can easily
          book appointments, doctors can manage schedules, and administrators
          can track all activities in one place.
        </p>
      </div>

      {/* FEATURES */}
      <div style={card}>
        <h2>Our Services</h2>

        <div style={grid}>
          <div
             style={box}
             onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
           <h3>📅 Appointment Booking</h3>
           <p>Book appointments with doctors quickly and easily.</p>
          </div>

          <div style={box}
           style={box}
             onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }>
            <h3>👨‍⚕️ Doctor Management</h3>
            <p>View doctor specialization, experience, and availability.</p>
          </div>

          <div style={box}
           style={box}
             onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }>
            <h3>🧾 Patient Records</h3>
            <p>Maintain patient details and appointment history.</p>
          </div>

          <div style={box}
           style={box}
             onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }>
            <h3>📊 Dashboard</h3>
            <p>Track hospital data with a clean and simple dashboard.</p>
          </div>
        </div>
      </div>

      {/* MISSION */}
      <div style={card}
       style={box}
             onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }>
        <h2>Our Mission</h2>
        <p>
          Our mission is to improve healthcare accessibility by using technology
          to provide faster, safer, and more reliable hospital services.
        </p>
      </div>

      {/* FOOTER */}
      <div style={{ textAlign: "center", marginTop: "20px", color: "gray" }}>
        <p>© 2026 ABD Hospital | All Rights Reserved</p>
      </div>

    </div>
  );
}

/* styles */
const card = {
  background: "white",
  padding: "20px",
  marginBottom: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

const grid = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap"
};

const box = {
  flex: "1",
  minWidth: "200px",
  background: "#f9fafb",
  padding: "15px",
  borderRadius: "8px",
  transition: "0.3s"
  
};

export default About;
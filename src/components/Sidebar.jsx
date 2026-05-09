import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      position: "fixed",
      width: "220px",
      height: "100vh",
      background: "#1e293b",
      color: "white",
      padding: "20px"
    }}>
      <h2>ABD Hospital 🏥</h2>

      <div style={{ marginTop: "30px", display: "flex", flexDirection: "column", gap: "15px" }}>
        <Link to="/" style={link}>Dashboard</Link>
        <Link to="/doctors" style={link}>Doctors</Link>
        <Link to="/appointments" style={link}>Appointments</Link>
        <Link to="/patients" style={link}>Patients</Link>
        <Link to="/about" style={link}>About</Link>
      </div>
    </div>
  );
}

const link = {
  color: "white",
  textDecoration: "none"
};

export default Sidebar;



import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import doctors from "../data/doctors";

import {
  Stethoscope,
  Users,
  CalendarCheck,
  Activity,
  HeartPulse
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const navigate = useNavigate();

  const [totalDoctors, setTotalDoctors] = useState(0);
  const [totalPatients, setTotalPatients] = useState(0);
  const [totalAppointments, setTotalAppointments] = useState(0);
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setTotalDoctors(doctors.length);

    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(data);

    setTotalAppointments(data.length);

    const uniquePatients = [...new Set(data.map((a) => a.patient))];
    setTotalPatients(uniquePatients.length);
  }, []);

  const confirmed = appointments.filter(a => a.status === "Confirmed").length;
  const pending = appointments.filter(a => !a.status || a.status === "Pending").length;

  const pieData = [
    { name: "Confirmed", value: confirmed },
    { name: "Pending", value: pending }
  ];

  const barData = [
    { name: "Doctors", value: totalDoctors },
    { name: "Patients", value: totalPatients },
    { name: "Appointments", value: totalAppointments }
  ];

  const COLORS = ["#22c55e", "#f59e0b"];

  // ✨ hover animation
  const cardStyle = {
    transition: "0.3s",
    cursor: "pointer",
    borderRadius: "12px"
  };

  const hoverEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-6px)";
    e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.15)";
  };

  const hoverLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
  };

  return (
    <div className="container-fluid p-0">

      {/* 🔥 HERO (UNCHANGED) */}
      <div style={{ position: "relative", marginBottom: "70px" }}>
        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
          alt="hospital"
          style={{
            width: "100%",
            height: "600px",
            objectFit: "cover",
            filter: "brightness(70%)"
          }}
        />

        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          textAlign: "center",
          width: "100%"
        }}>
          <h2>Welcome to ABD Hospital 🏥</h2>
          <p>Your health, our priority</p>

          <input
            className="form-control mt-3"
            style={{ maxWidth: "400px", margin: "auto" }}
            placeholder="Search doctors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/appointments")}
          >
            Book Appointment
          </button>
        </div>
      </div>

      {/* 📦 CONTENT */}
      <div className="container py-4">

        {/* 🩺 STATS CARDS */}
        <div className="row g-4">

          <div className="col-md-3">
            <div className="card p-4 text-center shadow-sm" style={cardStyle}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}>
              <Stethoscope size={28} />
              <h3>{totalDoctors}</h3>
              <p>Doctors</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-4 text-center shadow-sm" style={cardStyle}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}>
              <Users size={28} />
              <h3>{totalPatients}</h3>
              <p>Patients</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-4 text-center shadow-sm" style={cardStyle}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}>
              <CalendarCheck size={28} />
              <h3>{totalAppointments}</h3>
              <p>Appointments</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-4 text-center shadow-sm" style={cardStyle}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}>
              <Activity size={28} />
              <h3>24/7</h3>
              <p>Emergency</p>
            </div>
          </div>

        </div>

        {/* 📊 CHARTS */}
        <h4 className="mt-5 mb-3">Analytics</h4>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <h6 className="text-center mb-3">Appointments Status</h6>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" outerRadius={90}>
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <h6 className="text-center mb-3">System Overview</h6>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* 🏥 SERVICES */}
        <h4 className="mt-5 mb-3">Services</h4>

        <div className="row g-4">
          {["General", "Cardiology", "Dental", "Emergency"].map((s, i) => (
            <div className="col-md-3" key={i}>
              <div className="card p-4 text-center shadow-sm"
                style={cardStyle}
                onMouseEnter={hoverEnter}
                onMouseLeave={hoverLeave}>
                <HeartPulse />
                <h5 className="mt-2">{s}</h5>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
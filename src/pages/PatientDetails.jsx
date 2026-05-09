import { useLocation, useNavigate } from "react-router-dom";

function PatientDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <p>No data</p>;

  return (
    <div>
      <h2>Patient Details</h2>

      <div className="card">
        <p><b>Name:</b> {state.patient}</p>
        <p><b>Doctor:</b> {state.doctor}</p>
        <p><b>Time:</b> {state.time}</p>
        <p>
          <b>Status:</b>{" "}
          <span style={{ color: state.status === "Active" ? "green" : "red" }}>
            {state.status}
          </span>
        </p>

        <button onClick={() => navigate(-1)}>⬅ Back</button>
      </div>
    </div>
  );
}

export default PatientDetails;
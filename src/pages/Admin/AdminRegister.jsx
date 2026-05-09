import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin.css";

function AdminRegister() {

  const navigate = useNavigate();

  // 🔥 STATES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  // =====================================================
  // ✅ REGISTER ADMIN
  // =====================================================

  const registerAdmin = () => {

    if (!name || !email || !password) {
      alert("Fill all fields");
      return;
    }

    const newAdmin = {
      name,
      email,
      password
    };

    fetch("http://localhost:5000/admin-register", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(newAdmin)

    })

      .then((res) => res.json())

      .then(() => {

        alert("Admin Registered Successfully ✅");

        navigate("/admin-login");

      });

  };




  // =====================================================
  // 🎯 UI
  // =====================================================

  return (

    <div className="login-page">

      <div className="login-card">

        <h1>Admin Register 👨‍💼</h1>

        <input
          type="text"
          placeholder="Admin Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={registerAdmin}>
          Register
        </button>

      </div>

    </div>

  );

}

export default AdminRegister;
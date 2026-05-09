import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin.css";

function AdminLogin() {

  const navigate = useNavigate();

  // 🔥 STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");




  // =====================================================
  // ✅ LOGIN ADMIN
  // =====================================================

  const loginAdmin = () => {

    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    fetch("http://localhost:5000/api/auth/login", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        email,
        password
      })

    })

      .then((res) => res.json())

      .then((data) => {

        if (data.success) {

          localStorage.setItem(
            "admin",
            JSON.stringify(data.admin)
          );

          localStorage.setItem(
            "adminLoggedIn",
            "true"
          );

          alert("Admin Login Success ✅");

          navigate("/admin-dashboard");

        }

        else {

          alert("Invalid Credentials");

        }

      });

  };




  // =====================================================
  // 🎯 UI
  // =====================================================

  return (

    <div className="login-page">

      <div className="login-card">

        <h1>Admin Login 🔐</h1>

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

        <button onClick={loginAdmin}>
          Login
        </button>

      </div>

    </div>

  );

}

export default AdminLogin;
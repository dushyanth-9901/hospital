import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Login() {

  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 PREVIOUS PAGE
  const from = location.state?.from || "/";

  // 🔥 STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  // =====================================================
  // 🔐 LOGIN FUNCTION
  // =====================================================

  const handleLogin = () => {

    // ❌ EMPTY CHECK
    if (!email || !password) {

      alert("Enter Email & Password");

      return;
    }



    // =====================================================
    // 👑 ADMIN LOGIN
    // =====================================================

    const adminEmail = "admin@gmail.com";
    const adminPassword = "admin123";

    if (
      email === adminEmail &&
      password === adminPassword
    ) {

      // 🔥 SAVE ADMIN SESSION
      localStorage.setItem(
        "adminLoggedIn",
        "true"
      );

      alert("Admin Login Success ✅");

      navigate("/admin-dashboard");

      return;
    }




    // =====================================================
    // 👤 USER LOGIN
    // =====================================================

    const users =
      JSON.parse(localStorage.getItem("users")) || [];



    // 🔍 FIND USER
    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );



    // ❌ USER NOT FOUND
    if (!user) {

      alert(
        "User Not Registered! Please Register First"
      );

      navigate("/register");

      return;
    }



    // ✅ LOGIN SUCCESS
    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    alert("Login Success ✅");



    // 🔥 REDIRECT
    navigate(from);

  };






  // =====================================================
  // 🎨 UI
  // =====================================================

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #dbeafe, #eff6ff)"
      }}
    >

      <div
        style={{
          width: "400px",
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
            color: "#1e3a8a"
          }}
        >

          Hospital Login 🏥

        </h1>

        <p
          style={{
            textAlign: "center",
            color: "gray",
            marginBottom: "30px"
          }}
        >
          Welcome Back
        </p>



        {/* 📧 EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "15px"
          }}
        />



        {/* 🔒 PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "15px"
          }}
        />



        {/* 🔥 LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px"
          }}
        >

          Login

        </button>



        {/* 📝 REGISTER */}
        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
            color: "#555"
          }}
        >

          New User?

          <span
            onClick={() =>
              navigate("/register")
            }
            style={{
              color: "#2563eb",
              cursor: "pointer",
              marginLeft: "5px",
              fontWeight: "bold"
            }}
          >

            Register Here

          </span>

        </p>

      </div>

    </div>

  );

}

export default Login;
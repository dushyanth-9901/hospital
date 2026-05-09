import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  // 🔥 STATES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");




  // =====================================================
  // 📝 REGISTER FUNCTION
  // =====================================================

  const handleRegister = () => {

    // ❌ EMPTY CHECK
    if (!name || !email || !password) {

      alert("Fill All Fields");

      return;
    }



    // 🔥 GET USERS
    const users =
      JSON.parse(localStorage.getItem("users")) || [];



    // 🔍 CHECK EXISTING USER
    const exists = users.find(
      (u) => u.email === email
    );



    // ❌ ALREADY EXISTS
    if (exists) {

      alert("User Already Exists!");

      return;
    }



    // ✅ CREATE NEW USER
    const newUser = {

      name,
      email,
      password,
      role: "user"

    };



    // ✅ SAVE USER
    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );



    // ✅ SUCCESS
    alert("Registration Successful ✅");



    // 🔥 GO LOGIN
    navigate("/");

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
        background: "#f3f4f6"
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
            marginBottom: "30px"
          }}
        >

          User Registration 📝

        </h1>



        {/* 👤 NAME */}
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ddd"
          }}
        />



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
            border: "1px solid #ddd"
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
            border: "1px solid #ddd"
          }}
        />



        {/* 🔥 REGISTER BUTTON */}
        <button
          onClick={handleRegister}
          style={{
            width: "100%",
            padding: "12px",
            background: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >

          Register

        </button>



        {/* 🔐 LOGIN */}
        <p
          style={{
            marginTop: "20px",
            textAlign: "center"
          }}
        >

          Already Have Account?

          <span
            onClick={() =>
              navigate("/")
            }
            style={{
              color: "#2563eb",
              cursor: "pointer",
              marginLeft: "5px",
              fontWeight: "bold"
            }}
          >

            Login

          </span>

        </p>

      </div>

    </div>

  );

}

export default Register;
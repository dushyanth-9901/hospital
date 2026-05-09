import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

// 🔥 USER PAGES
import Dashboard from "./pages/Dashboard";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import Patients from "./pages/Patients";
import About from "./pages/About";
import Register from "./pages/Registation";
import PatientDetails from "./pages/PatientDetails";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

// 🔐 USER PROTECTION
import ProtectedRoute from "./components/ProtectedRoute";

// 👑 ADMIN PAGES
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminDoctors from "./pages/Admin/AdminDoctors";
import AdminPatients from "./pages/Admin/AdminPatients";
import AdminAppointments from "./pages/Admin/AdminAppointments";
import AdminAttendance from "./pages/Admin/AdminAttendance";
import AdminStats from "./pages/Admin/AdminStats";

// 🎨 CSS
import "./styles/global.css";
import "./styles/admin.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ===================================================== */}
        {/* 🔐 LOGIN FIRST PAGE */}
        {/* ===================================================== */}

        <Route
          path="/"
          element={<Login />}
        />



        {/* ===================================================== */}
        {/* 📝 REGISTER */}
        {/* ===================================================== */}

        <Route
          path="/register"
          element={<Register />}
        />



        {/* ===================================================== */}
        {/* 👑 ADMIN PAGES */}
        {/* ===================================================== */}

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin-doctors"
          element={<AdminDoctors />}
        />

        <Route
          path="/admin-patients"
          element={<AdminPatients />}
        />

        <Route
          path="/admin-appointments"
          element={<AdminAppointments />}
        />

        <Route
          path="/admin-attendance"
          element={<AdminAttendance />}
        />

        <Route
          path="/admin-stats"
          element={<AdminStats />}
        />



        {/* ===================================================== */}
        {/* 🔐 USER DASHBOARD */}
        {/* ===================================================== */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>
          }
        />



        {/* ===================================================== */}
        {/* 🔐 USER PAGES */}
        {/* ===================================================== */}

        <Route
          path="/doctors"
          element={
            <ProtectedRoute>

              <Layout>
                <Doctors />
              </Layout>

            </ProtectedRoute>
          }
        />



        <Route
          path="/appointments"
          element={
            <ProtectedRoute>

              <Layout>
                <Appointments />
              </Layout>

            </ProtectedRoute>
          }
        />



        <Route
          path="/patients"
          element={
            <ProtectedRoute>

              <Layout>
                <Patients />
              </Layout>

            </ProtectedRoute>
          }
        />



        <Route
          path="/about"
          element={
            <ProtectedRoute>

              <Layout>
                <About />
              </Layout>

            </ProtectedRoute>
          }
        />



        <Route
          path="/patient-details"
          element={
            <ProtectedRoute>

              <Layout>
                <PatientDetails />
              </Layout>

            </ProtectedRoute>
          }
        />



        <Route
          path="/contact"
          element={
            <ProtectedRoute>

              <Layout>
                <Contact />
              </Layout>

            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
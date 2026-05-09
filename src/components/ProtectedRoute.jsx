import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const location = useLocation();

  if (!isLoggedIn) {
    // 🔥 CHANGE HERE (login → register)
    return <Navigate to="/register" state={{ from: location.pathname }} />;
  }

  return children;
}

export default ProtectedRoute;
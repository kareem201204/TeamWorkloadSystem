import { Navigate } from "react-router-dom";
import { getUserRole } from "../utils/auth";

function ProtectedRoute({ children, role }: any) {
  const token = localStorage.getItem("token");
  const userRole = getUserRole();

  if (!token) {
    return <Navigate to="/" />;
  }

  if (role && userRole !== role) {
  return <Navigate to="/dashboard" />;
}

  return children;
}

export default ProtectedRoute;
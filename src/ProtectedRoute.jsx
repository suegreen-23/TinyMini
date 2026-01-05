import { Navigate } from "react-router-dom";
import { auth } from "./firebase";

export default function ProtectedRoute({ children, requiredRole }) {
  const user = auth.currentUser;
  const role = localStorage.getItem("userRole");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

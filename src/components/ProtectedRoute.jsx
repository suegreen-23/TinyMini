// components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ 
  children, 
  requiredRole = null 
}) {
  const { user, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  if (!user) {
    // Jika belum login, redirect ke login
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    // Jika role tidak sesuai
    if (requiredRole === "admin") {
      // Jika mencoba akses admin tapi bukan admin, redirect ke home
      return <Navigate to="/" replace />;
    }
    // Untuk role lainnya, bisa ditambahkan logic sesuai kebutuhan
    return <Navigate to="/" replace />;
  }

  return children;
}
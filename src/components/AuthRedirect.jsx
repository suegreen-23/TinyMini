// components/AuthRedirect.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Hero from "./Hero";

export default function AuthRedirect() {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user && role === "admin") {
      // Jika admin sudah login, redirect ke dashboard admin
      navigate("/admin", { replace: true });
    }
    // Untuk user biasa, tidak perlu redirect - tetap di Hero
  }, [user, role, loading, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return <Hero />;
}
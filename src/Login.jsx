import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "./firebase";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "./firebase.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔥 Redirect otomatis jika sudah login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/"); // atau halaman lain
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 🔍 Cek ke Firestore
      const q = query(collection(db, "users"), where("email", "==", user.email));
      const querySnapshot = await getDocs(q);

      let role = "user";

      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        role = userData.role || "user";
      }

      alert("Login berhasil!");

      // 🔀 Redirect sesuai role
      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.error("LOGIN ERROR:", error);
      alert("Login gagal: " + error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f3ece0]">
      <div className="bg-[#fdf6ec] p-8 rounded-2xl shadow-lg w-80 md:w-96 border border-[#d1b56a]">
        <h2
          className="text-2xl font-semibold text-center text-[#7a4b2e] mb-6 tracking-wide"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Login
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-sm text-[#5c3b2f]"
            style={{ fontFamily: "Poppins, sans-serif" }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-sm text-[#5c3b2f]"
            style={{ fontFamily: "Poppins, sans-serif" }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-[#b78c58] hover:bg-[#a5753f] text-white font-semibold py-2 rounded-md transition text-sm"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Login
          </button>
        </form>

        <p
          className="mt-6 text-center text-[#5c3b2f] text-sm"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Belum punya akun?{" "}
          <Link to="/register" className="text-[#a5753f] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

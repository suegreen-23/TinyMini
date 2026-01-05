import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    username: "",
    phone: "",
    address: "",
    birthdate: "",
    gender: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Password dan konfirmasi password tidak sama!");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        username: form.username,
        email: form.email,
        phone: form.phone,
        address: form.address,
        birthdate: form.birthdate,
        gender: form.gender,
        profilePic: "",
        createdAt: new Date(),
      });

      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Registration failed: " + error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f3ece0]">
      <form
        onSubmit={handleRegister}
        className="bg-[#fdf6ec] p-8 rounded-2xl shadow-lg w-80 md:w-96 border border-[#d1b56a] space-y-3"
      >
        <h2 className="text-2xl font-bold text-center text-[#7a4b2e] mb-4">
          Register
        </h2>

        <input
          name="username"
          type="text"
          placeholder="Username"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
          required
        />
        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
          required
        />
        <input
          name="phone"
          type="text"
          placeholder="Phone Number"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
        />
        <input
          name="address"
          type="text"
          placeholder="Address"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
        />
        <input
          name="birthdate"
          type="date"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
        />
        <select
          name="gender"
          onChange={handleChange}
          className="w-full p-2 border border-[#c9a66b] rounded-md focus:outline-none focus:ring-1 focus:ring-[#b78c58] text-[#5c3b2f]"
        >
          <option value="">Select Gender</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
        </select>

        <button
          type="submit"
          className="w-full bg-[#b78c58] hover:bg-[#a5753f] text-white font-semibold py-2 rounded-md transition"
        >
          Register
        </button>

        <p className="mt-4 text-center text-[#5c3b2f] text-sm">
          Sudah punya akun?{" "}
          <Link to="/login" className="text-[#a5753f] hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;

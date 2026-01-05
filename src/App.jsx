import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7f2ec]">
      <Navbar />

      {/* tempat semua halaman anak dirender */}
      <Outlet />
    </div>
  );
}

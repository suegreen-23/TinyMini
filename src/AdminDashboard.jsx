import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "./firebase";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";

export default function AdminDashboard() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [topProducts, setTopProducts] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isDashboardHome = location.pathname === "/admin";

  useEffect(() => {
  const fetchData = async () => {
    try {
      const usersSnap = await getDocs(collection(db, "users"));

      // Ambil hanya pesanan dengan status Selesai
      const ordersSnap = await getDocs(collection(db, "orders"));

      const finishedOrders = ordersSnap.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((order) => order.status === "Selesai");

      // Total user & pesanan selesai
      setTotalUsers(usersSnap.size);
      setTotalOrders(finishedOrders.length);

      // Hitung pendapatan & produk terlaris
      let income = 0;
      const productCount = {};

      finishedOrders.forEach((order) => {
        const total =
          order.totalPrice ||
          (order.price && order.quantity
            ? order.price * order.quantity
            : 0);

        income += total;

        const menu = order.menuName || "Unknown";
        const qty = order.quantity || 1;

        productCount[menu] = (productCount[menu] || 0) + qty;
      });

      setTotalIncome(income);

      // Sort → ambil top 5
      const sortedProducts = Object.entries(productCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

      setTopProducts(sortedProducts);
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  };

  fetchData();
}, []);


  return (
    <div className="flex min-h-screen bg-[#fdf8f3] text-[#3b2f2f] font-poppins">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#6f4e37] text-white flex flex-col p-6 shadow-lg">
        <div className="mb-10 border-b border-[#b08968] pb-4">
          <h1 className="text-xl font-bold mb-1">Admin Panel</h1>
          <p className="text-sm text-[#f1e0c8]">adminnajwa@gmail.com</p>
        </div>

        <nav className="space-y-2 flex-1">

          <button
            onClick={() => navigate("/admin")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              isActive("/admin") ? "bg-[#b08968]" : "hover:bg-[#b08968]/70"
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/admin/kelola-user")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              isActive("/admin/kelola-user")
                ? "bg-[#b08968]"
                : "hover:bg-[#b08968]/70"
            }`}
          >
            Kelola User
          </button>

          <button
            onClick={() => navigate("/admin/status-pesanan")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              isActive("/admin/status-pesanan")
                ? "bg-[#b08968]"
                : "hover:bg-[#b08968]/70"
            }`}
          >
            Status Pesanan
          </button>

          <button
            onClick={() => navigate("/admin/laporan-keuangan")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              isActive("/admin/laporan-keuangan")
                ? "bg-[#b08968]"
                : "hover:bg-[#b08968]/70"
            }`}
          >
            Laporan Keuangan
          </button>

          <button
            onClick={() => navigate("/admin/riwayat-pesanan")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              isActive("/admin/riwayat-pesanan")
                ? "bg-[#b08968]"
                : "hover:bg-[#b08968]/70"
            }`}
          >
            Riwayat Pesanan
          </button>

          <button
            onClick={async () => {
              await signOut(auth);
              navigate("/login");
            }}
            className="flex items-center gap-2 w-full text-left mt-4 px-4 py-2 rounded-lg hover:bg-[#b08968]"
          >
            <ArrowRightOnRectangleIcon className="w-5 h-5" />
            Logout
          </button>

        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10">

        {isDashboardHome ? (
          <>
            <h1 className="text-3xl font-bold text-[#5c4331] mb-8">
              Dashboard Admin
            </h1>

            {/* Statistik */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-white p-6 rounded-xl shadow border border-[#f3e2c3]">
                <h2 className="text-lg font-semibold">Total Pengguna</h2>
                <p className="text-3xl font-bold text-[#b9894c]">
                  {totalUsers}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow border border-[#f3e2c3]">
                <h2 className="text-lg font-semibold">Total Pesanan</h2>
                <p className="text-3xl font-bold text-[#b9894c]">
                  {totalOrders}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow border border-[#f3e2c3]">
                <h2 className="text-lg font-semibold">Total Pendapatan</h2>
                <p className="text-3xl font-bold text-[#b9894c]">
                  Rp {totalIncome.toLocaleString("id-ID")}
                </p>
              </div>
            </div>

            {/* Produk Terlaris */}
            <div className="bg-white p-6 rounded-xl shadow border border-[#f3e2c3] w-full md:w-2/3">
              <h2 className="text-xl font-semibold mb-4 text-[#5c4331]">
                🍰 Produk Terlaris
              </h2>

              <ul className="list-disc list-inside space-y-2">
                {topProducts.length > 0 ? (
                  topProducts.map(([name, qty], i) => (
                    <li key={i} className="text-[#3b2f2f]">
                      {name}{" "}
                      <span className="text-[#b9894c] font-medium">
                        ({qty}x)
                      </span>
                    </li>
                  ))
                ) : (
                  <p className="text-gray-500 italic">Belum ada data produk</p>
                )}
              </ul>
            </div>
          </>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}

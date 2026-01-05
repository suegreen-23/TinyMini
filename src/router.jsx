// router.jsx
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Login from "./Login";
import Register from "./Register";
import MyAccount from "./MyAccount";
import Hero from "./components/Hero";
import Menu from "./Menu";
import MyOrders from "./MyOrders";
import OrderForm from "./OrderForm";
import AdminDashboard from "./AdminDashboard";
import Contact from "./components/Contact";





import KelolaUser from "./admin/KelolaUser";
import StatusPesanan from "./admin/StatusPesanan";
import RiwayatPesanan from "./admin/RiwayatPesanan";
import LaporanKeuangan from "./admin/LaporanKeuangan";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // ← berisi Navbar + <Outlet />
    children: [
      { path: "/", element: <Hero /> },
      { path: "/menu", element: <Menu /> },
      { path: "/order", element: <OrderForm /> },
      { path: "/myorders", element: <MyOrders /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/account", element: <MyAccount /> },
      { path: "/contact", element: <Contact /> },  
    

    ],
  },

  // ================================
  //            ADMIN ROUTES
  // ================================
  {
    path: "/admin",
    element: <AdminDashboard />, // ← WAJIB ADA Outlet DI DALAM AdminDashboard!
    children: [
      { path: "kelola-user", element: <KelolaUser /> },
      { path: "status-pesanan", element: <StatusPesanan /> },
      { path: "riwayat-pesanan", element: <RiwayatPesanan /> },
      { path: "laporan-keuangan", element: <LaporanKeuangan /> },
    ],
  },
]);

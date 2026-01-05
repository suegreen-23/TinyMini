import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle, FaList } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efek transparansi saat scroll (dengan optimasi)
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 80;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      onClick={() => setOpenMobileMenu(false)}
      className={`transition-colors duration-300 ${
        location.pathname === to
          ? "text-[#d7b273] font-semibold"
          : "text-[#f8f3ef] hover:text-[#d7b273]"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-6xl px-8 py-4 rounded-2xl shadow-xl flex justify-between items-center z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#4a2f1b]/70 backdrop-blur-md"
          : "bg-[#4a2f1b]/90 backdrop-blur-md"
      }`}
    >
      {/* Brand */}
      <Link to="/" className="font-bold text-2xl tracking-wide text-[#f8f3ef]">
        Tiny<span className="text-[#d7b273]">Mini</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex space-x-8 text-sm font-medium text-[#f8f3ef]">
        {navLink("/", "Home")}
        {navLink("/menu", "Menu")}
        {navLink("/contact", "Contact")}
      </div>

      {/* User + Pesanan */}
      <div className="flex items-center gap-4">
        {user && (
          <div
            className="flex items-center gap-2 cursor-pointer text-[#f8f3ef] hover:text-[#d7b273] transition"
            onClick={() => navigate("/myorders")}
          >
            <FaList />
            <span className="text-sm font-semibold hidden md:inline">
              Pesanan Saya
            </span>
          </div>
        )}

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setOpenUserMenu(!openUserMenu)}
            className="text-3xl text-[#f8f3ef] hover:text-[#d7b273] transition"
          >
            <FaUserCircle />
          </button>

          {openUserMenu && (
            <div className="absolute right-0 mt-2 bg-[#4a2f1b] border border-[#3b2614] rounded-lg shadow-lg flex flex-col py-2 w-40 z-50">
              {user ? (
                <>
                  <span className="px-4 py-2 text-[#f8f3ef] text-sm border-b border-[#3b2614]">
                    {user.email}
                  </span>
                  <Link
                    to="/account"
                    className="px-4 py-2 text-[#f8f3ef] hover:text-[#d7b273]"
                    onClick={() => setOpenUserMenu(false)}
                  >
                    My Account
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setOpenUserMenu(false);
                    }}
                    className="text-left px-4 py-2 text-[#f8f3ef] hover:text-[#d7b273]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 text-[#f8f3ef] hover:text-[#d7b273]"
                    onClick={() => setOpenUserMenu(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-[#f8f3ef] hover:text-[#d7b273]"
                    onClick={() => setOpenUserMenu(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden relative">
          <button
            onClick={() => setOpenMobileMenu(!openMobileMenu)}
            className="text-[#d7b273] font-bold text-2xl"
          >
            ☰
          </button>

          {openMobileMenu && (
            <div className="absolute right-0 mt-2 bg-[#4a2f1b] border border-[#3b2614] rounded-lg shadow-lg p-4 flex flex-col space-y-2 w-40 z-50">
              {navLink("/", "Home")}
              {navLink("/menu", "Menu")}
              {navLink("/myorders", "Pesanan")}
              {navLink("/contact", "Contact")}
              <hr className="border-[#70553b]" />

              {user ? (
                <>
                  <Link
                    to="/account"
                    className="text-[#f8f3ef] hover:text-[#d7b273]"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left text-[#f8f3ef] hover:text-[#d7b273]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-[#f8f3ef] hover:text-[#d7b273]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-[#f8f3ef] hover:text-[#d7b273]"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

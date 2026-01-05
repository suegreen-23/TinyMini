import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export default function Menu() {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  // ngecek login
  useEffect(() => {
    const auth = getAuth();
    const unsub = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsub();
  }, []);

  const menuItems = [
    {
      id: "1",
      name: "Martabak Mini Coklat",
      price: 4000,
      img: "/image/chocolate.jpg",
    },
    {
      id: "2",
      name: "Martabak Mini Coklat Keju",
      price: 4000,
      img: "/image/kj.jpg",
    },
    {
      id: "3",
      name: "Martabak Mini Matcha",
      price: 4000,
      img: "/image/matcha.jpg",
    },
    {
      id: "4",
      name: "Martabak Mini Redvelvet",
      price: 4000,
      img: "/image/redvelvet.jpg",
    },
  ];

  // Fungsi buat pesan
  const handleOrderClick = (menu) => {
    if (!currentUser) {
      alert("Silakan login terlebih dahulu untuk memesan TinyMini");
      navigate("/login");
      return;
    }
    navigate("/order", { state: menu });
  };

  return (
    <div className="font-poppins bg-[#fef9f4] text-[#3b2f2f] min-h-screen px-6 py-20"><br /><br />
      <h2 className="text-center text-5xl font-extrabold mb-14 tracking-wide">
        Menu Tiny Mini
      </h2>

      {/* Daftar Menu */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 max-w-6xl mx-auto">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#fffaf3] rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 hover:rotate-1 transition-all duration-300"
          >
            <div className="h-56 md:h-64 lg:h-72 w-full overflow-hidden relative">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-[#d7b273] text-[#3b2f2f] text-sm font-bold px-3 py-1 rounded-full shadow-md">
                Rp {item.price.toLocaleString()}
              </div>
            </div>

            <div className="flex flex-col flex-grow p-6 text-center">
              <h3 className="text-xl font-bold mb-3">{item.name}</h3>

              <button
                onClick={() => handleOrderClick(item)}
                className="mt-auto bg-[#d7b273] hover:bg-[#e3c184] text-[#3b2f2f] font-semibold px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-[#2c1e1a] text-[#f0e5db] text-center py-4 shadow-[0_-4px_10px_rgba(0,0,0,0.3)] z-50">
        <p>© 2025 Martabak Manis Premium. All rights reserved.</p>
      </footer>
    </div>
  );
}

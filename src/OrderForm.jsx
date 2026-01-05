import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

function OrderForm() {
  const { state: menu } = useLocation();
  const navigate = useNavigate();
  const user = auth.currentUser;

  const [orderData, setOrderData] = useState({
    quantity: 1,
    address: "",
    note: "",
  });

  useEffect(() => {
    if (!menu) {
      alert("Data menu tidak ditemukan. Silakan pilih menu terlebih dahulu.");
      navigate("/menu");
    }
  }, [menu, navigate]);

  const handleChange = (e) => {
    setOrderData({ ...orderData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Harap login terlebih dahulu untuk memesan!");
      navigate("/login");
      return;
    }

    if (!menu?.name || !menu?.price) {
      alert("Data menu tidak lengkap. Silakan kembali ke halaman menu.");
      navigate("/menu");
      return;
    }

    try {
      const newOrder = {
        userId: user.uid,
        email: user.email,
        menuName: menu.name,
        price: menu.price,
        quantity: parseInt(orderData.quantity),
        address: orderData.address,
        note: orderData.note,
        status: "Menunggu Konfirmasi",
        createdAt: new Date(),
      };

      console.log("Menyimpan pesanan:", newOrder);

      await addDoc(collection(db, "orders"), newOrder);

      alert("Pesanan berhasil dibuat!");
      navigate("/myorders");
    } catch (error) {
      console.error("Gagal membuat pesanan:", error);
      alert("Gagal membuat pesanan: " + error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f8f0e0]">
      <form
        onSubmit={handleSubmit}
        className="bg-[#fffaf3] border border-[#e6d3ad] shadow-md rounded-2xl p-8 w-full max-w-md space-y-5"
      >
        <h2 className="text-3xl font-bold text-center text-[#4a2f1b]">
          Buat Pesanan 🍯
        </h2>

        {menu && (
          <div className="bg-[#f9f3e4] border border-[#e6d3ad] p-4 rounded-xl text-[#4a2f1b]">
            <p>
              <strong>Menu:</strong> {menu.name}
            </p>
            <p>
              <strong>Harga:</strong> Rp {menu.price.toLocaleString()}
            </p>
          </div>
        )}

        <input
          type="number"
          name="quantity"
          value={orderData.quantity}
          onChange={handleChange}
          placeholder="Jumlah"
          className="w-full border border-[#e6d3ad] p-3 rounded-lg focus:ring-2 focus:ring-[#d7b273] outline-none bg-[#fffdf8]"
          required
          min="1"
        />

        <textarea
          name="address"
          placeholder="Alamat Pengantaran"
          value={orderData.address}
          onChange={handleChange}
          className="w-full border border-[#e6d3ad] p-3 rounded-lg h-24 resize-none focus:ring-2 focus:ring-[#d7b273] outline-none bg-[#fffdf8]"
          required
        />

        <textarea
          name="note"
          placeholder="Catatan (opsional)"
          value={orderData.note}
          onChange={handleChange}
          className="w-full border border-[#e6d3ad] p-3 rounded-lg h-20 resize-none focus:ring-2 focus:ring-[#d7b273] outline-none bg-[#fffdf8]"
        />

        <button
          type="submit"
          className="w-full bg-[#d7b273] text-white font-semibold py-3 rounded-full hover:bg-[#e5c27a] transition duration-300 shadow-sm"
        >
          Buat Pesanan
        </button>
      </form>
    </div>
  );
}

export default OrderForm;

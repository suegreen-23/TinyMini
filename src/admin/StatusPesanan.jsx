import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc,
  addDoc,
} from "firebase/firestore";

function StatusPesanan() {
  const [orders, setOrders] = useState([]);

  // Ambil data realtime dari Firestore
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "orders"), (snapshot) => {
      const data = snapshot.docs.map((docu) => ({
        id: docu.id,
        ...docu.data(),
      }));
      setOrders(data);
    });

    return () => unsub();
  }, []);

  // Fungsi untuk update status pesanan
  const handleStatusChange = async (id, newStatus, order) => {
    try {
      console.log("Updating order:", id, "to status:", newStatus);

      const orderRef = doc(db, "orders", id);
      await updateDoc(orderRef, { status: newStatus });

      console.log("✅ Berhasil update status di Firestore!");

      // Tambahkan ke riwayat & keuangan jika sudah selesai
      if (newStatus === "Selesai") {
        const tanggal = new Date().toISOString();

        await addDoc(collection(db, "riwayat"), {
          ...order,
          status: "Selesai",
          selesaiAt: tanggal,
        });

        await addDoc(collection(db, "keuangan"), {
          total: order.price * order.quantity,
          tanggal: tanggal,
        });
      }

      // Update lokal biar UI langsung berubah
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    } catch (error) {
      console.error("❌ Gagal update status:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf8f3] p-8 font-poppins">
      <h1 className="text-3xl font-bold text-[#5c4331] mb-8 text-center">
        Kelola Status Pesanan 🍯
      </h1>

      <div className="overflow-x-auto bg-white border border-[#f1e0c8] rounded-2xl shadow-md p-6 max-w-6xl mx-auto">
        <table className="min-w-full text-left text-[#3b2f2f]">
          <thead>
            <tr className="bg-[#f8f1e3] text-[#4a3828]">
              <th className="p-3 border border-[#f1e0c8]">Nama Menu</th>
              <th className="p-3 border border-[#f1e0c8]">User</th>
              <th className="p-3 border border-[#f1e0c8]">Jumlah</th>
              <th className="p-3 border border-[#f1e0c8]">Total</th>
              <th className="p-3 border border-[#f1e0c8]">Status</th>
              <th className="p-3 border border-[#f1e0c8] text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-[#fffaf3] transition border-b border-[#f4e5c7]"
                >
                  <td className="p-3">{order.menuName}</td>
                  <td className="p-3">{order.email}</td>
                  <td className="p-3">{order.quantity}</td>
                  <td className="p-3">
                    Rp {(order.price * order.quantity).toLocaleString()}
                  </td>
                  <td
                    className={`p-3 font-semibold ${
                      order.status === "Selesai"
                        ? "text-green-700"
                        : order.status === "Sedang Diproses"
                        ? "text-[#b9894c]"
                        : "text-gray-600"
                    }`}
                  >
                    {order.status || "Menunggu Konfirmasi"}
                  </td>
                  <td className="p-3 text-center">
                    <select
                      value={order.status || "Menunggu Konfirmasi"}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value, order)
                      }
                      className="p-2 rounded-md border border-[#e5d3b3] bg-[#fcf8f2] focus:ring-2 focus:ring-[#d9b46a] outline-none"
                    >
                      <option>Menunggu Konfirmasi</option>
                      <option>Sedang Diproses</option>
                      <option>Sedang Diantar</option>
                      <option>Selesai</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-8 text-gray-500 italic"
                >
                  Belum ada pesanan 😅
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StatusPesanan;

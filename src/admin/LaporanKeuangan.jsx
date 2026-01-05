import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

function LaporanKeuangan() {
  const [riwayat, setRiwayat] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // Ambil data dari koleksi "orders" secara realtime
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Filter yang statusnya "Selesai"
      const selesai = data.filter((item) => item.status === "Selesai");

      // Hitung total pendapatan
      const totalPendapatan = selesai.reduce(
        (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
        0
      );

      setRiwayat(selesai);
      setTotal(totalPendapatan);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#fdf8f3] p-8 font-poppins">
      <h1 className="text-3xl font-bold text-[#5c4331] mb-10 text-center">
        Laporan Keuangan (Realtime)
      </h1>

      {/* === Kartu Total Pendapatan === */}
      <div className="bg-white border border-[#f2dfc2] shadow-lg rounded-2xl p-6 mb-8 max-w-3xl mx-auto text-center">
        <h2 className="text-lg font-semibold mb-2 text-[#4a3a2e]">
          Total Pendapatan
        </h2>
        <p className="text-5xl font-extrabold text-[#b9894c] mb-2">
          Rp {total.toLocaleString("id-ID")}
        </p>
        <p className="text-sm text-[#7a6652] italic">
          Berdasarkan pesanan yang berstatus <span className="font-semibold">"Selesai"</span>
        </p>
      </div>

      {/* === Tabel Riwayat === */}
      <div className="overflow-x-auto bg-white border border-[#f2dfc2] shadow-md rounded-2xl p-6 max-w-6xl mx-auto">
        <table className="min-w-full text-left text-[#3b2f2f]">
          <thead>
            <tr className="bg-[#f8f1e3] text-[#4a3828] border-b border-[#f1e0c8]">
              <th className="p-3">Tanggal</th>
              <th className="p-3">Nama Menu</th>
              <th className="p-3">User</th>
              <th className="p-3">Jumlah</th>
              <th className="p-3">Total Harga</th>
            </tr>
          </thead>
          <tbody>
            {riwayat.length > 0 ? (
              riwayat.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-[#f4e5c7] hover:bg-[#fffaf3] transition"
                >
                  <td className="p-3">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "-"}
                  </td>
                  <td className="p-3">{item.menuName}</td>
                  <td className="p-3">{item.email}</td>
                  <td className="p-3">{item.quantity}</td>
                  <td className="p-3 font-semibold text-[#b9894c]">
                    Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-8 text-gray-500 italic"
                >
                  Belum ada data pesanan yang selesai 😅
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LaporanKeuangan;

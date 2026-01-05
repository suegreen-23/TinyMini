import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, where, orderBy } from "firebase/firestore";

function RiwayatPesanan() {
  const [riwayat, setRiwayat] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "orders"),
      where("status", "==", "Selesai"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRiwayat(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#fdf8f3] p-8 font-poppins">
      <h1 className="text-3xl font-bold text-[#5c4331] mb-10 text-center">
        Riwayat Pesanan 📜
      </h1>

      <div className="overflow-x-auto bg-white border border-[#f3e2c3] shadow-md rounded-2xl p-6 max-w-6xl mx-auto">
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
                  className="border-b border-[#f4e5c7] hover:bg-[#fffaf3] transition-all duration-300"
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
                  Belum ada pesanan selesai 😅
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RiwayatPesanan;

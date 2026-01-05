import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db, auth } from "./firebase";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(collection(db, "orders"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const userOrders = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(userOrders);
    };

    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 bg-[#FFF8F0]">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center mb-8 text-[#D4A373]">
        Pesanan Saya 🧾
      </h1>

      {/* GRID WRAPPER */}
      <div className="w-full max-w-5xl">

        {orders.length === 0 ? (
          <p className="text-center text-lg text-[#8B5E3C]">
            Belum ada pesanan.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-6 bg-[#FFF5E0] rounded-3xl shadow-md border border-[#E2C6A8] flex flex-col"
              >
                <h2 className="text-xl font-semibold mb-2 text-[#B7791F]">
                  {order.menuName}
                </h2>

                <p className="text-[#8B5E3C]">Jumlah: {order.quantity}</p>

                <p className="text-[#6B3E26] mb-2">
                  Total: Rp {(order.price * order.quantity).toLocaleString()}
                </p>

                <p className="mt-auto">
                  Status:{" "}
                  <span
                    className="font-semibold"
                    style={{
                      color:
                        order.status.toLowerCase() === "selesai"
                          ? "#3E7D44" // hijau soft
                          : order.status.toLowerCase() === "pending"
                          ? "#D4A373" // gold
                          : "#B94A48", // merah soft
                    }}
                  >
                    {order.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;

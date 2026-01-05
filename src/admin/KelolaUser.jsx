import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function KelolaUser() {
  const [users, setUsers] = useState([]);

  const usersRef = collection(db, "users");

  const getUsers = async () => {
    const data = await getDocs(usersRef);
    setUsers(
      data.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "users", id));
    getUsers();
  };

  useEffect(() => {
    getUsers();
  }, []);

  const formatDate = (dateValue) => {
    if (!dateValue) return "-";
    try {
      const d = new Date(dateValue.seconds ? dateValue.seconds * 1000 : dateValue);
      return d.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    } catch {
      return "-";
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf8f3] p-8 font-poppins">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md border border-[#f1e0c8] p-8">
        <h2 className="text-3xl font-bold mb-6 text-[#5c4331] text-center">
          Kelola User 🍯
        </h2>

        <div className="overflow-x-auto mt-8">
          <table className="w-full border border-[#f0e0c0] text-left rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[#f8f1e3] text-[#4a3828]">
                <th className="p-3 border border-[#f0e0c0]">Username</th>
                <th className="p-3 border border-[#f0e0c0]">Email</th>
                <th className="p-3 border border-[#f0e0c0]">Role</th>
                <th className="p-3 border border-[#f0e0c0]">Phone</th>
                <th className="p-3 border border-[#f0e0c0]">Gender</th>
                <th className="p-3 border border-[#f0e0c0]">Created At</th>
                <th className="p-3 border border-[#f0e0c0] text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-[#fffaf3] transition border-t border-[#f4e5c7]"
                >
                  <td className="p-3 border border-[#f4e5c7]">
                    {user.username || "Tanpa Nama"}
                  </td>

                  <td className="p-3 border border-[#f4e5c7]">
                    {user.email}
                  </td>

                  <td className="p-3 border border-[#f4e5c7]">
                    {user.role || "User"}
                  </td>

                  <td className="p-3 border border-[#f4e5c7]">
                    {user.phone || "-"}
                  </td>

                  <td className="p-3 border border-[#f4e5c7]">
                    {user.gender || "-"}
                  </td>

                  <td className="p-3 border border-[#f4e5c7]">
                    {formatDate(user.createdAt)}
                  </td>

                  <td className="p-3 border border-[#f4e5c7] text-center">
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="bg-[#c4673b] text-white px-3 py-1 rounded-md hover:bg-[#a8552e] transition"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-gray-500 py-6 italic">
                    Belum ada data user.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

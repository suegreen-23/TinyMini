import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "./context/AuthContext";
import { db } from "./firebase";

const MyAccount = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data());
        }
      }
    };
    fetchProfile();
  }, [user]);

  if (!user)
    return (
      <div className="flex justify-center mt-20 text-[#4C3B2A]">
        Please log in first.
      </div>
    );

  return (
    <div className="w-full min-h-screen bg-[#F9F5F0] flex justify-center pt-16 pb-20 text-[#4C3B2A]">
      <div className="bg-[#FFFDF9] w-[90%] max-w-xl rounded-2xl shadow-lg p-8 border border-[#E8D8C3]">

        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-28 h-28 rounded-full bg-[#E8D8C3] flex items-center justify-center text-4xl text-[#4C3B2A] shadow-md">
            {profile?.username?.[0]?.toUpperCase() ?? "U"}
          </div>
          <h2 className="text-3xl font-bold mt-4">{profile?.username}</h2>
          <p className="text-[#7A6857] text-sm">{profile?.email}</p>
        </div>

        {/* Profile Info */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-4 border-b pb-2 border-[#E8D8C3]">
            Account Information
          </h3>

          <div className="grid grid-cols-1 gap-3 text-sm">

            <div className="flex justify-between border-b pb-2 border-[#F0E6D8]">
              <span className="font-semibold text-[#5B4636]">Phone:</span>
              <span>{profile?.phone || "-"}</span>
            </div>

            <div className="flex justify-between border-b pb-2 border-[#F0E6D8]">
              <span className="font-semibold text-[#5B4636]">Address:</span>
              <span>{profile?.address || "-"}</span>
            </div>

            <div className="flex justify-between border-b pb-2 border-[#F0E6D8]">
              <span className="font-semibold text-[#5B4636]">Birthdate:</span>
              <span>{profile?.birthdate || "-"}</span>
            </div>

            <div className="flex justify-between border-b pb-2 border-[#F0E6D8]">
              <span className="font-semibold text-[#5B4636]">Gender:</span>
              <span>{profile?.gender || "-"}</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default MyAccount;

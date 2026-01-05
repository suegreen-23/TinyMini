import { useState } from "react";
import { Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    message: "",
  });

  // Update form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Kirim ke WhatsApp
  const handleWhatsApp = (e) => {
  e.preventDefault();

  const phone = "6281388030928"; // Nomor Admin WA (format BENAR)

  const text =
    `👤 Nama: ${form.name || "Tanpa Nama"}\n` +
    `💬 Pesan:\n${form.message}`;

  const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");

  setForm({ ...form, message: "" });
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#efeae2] py-6 px-3 pt-32">

      {/* CARD */}
      <div className="w-full max-w-md bg-[#fffdf8] rounded-3xl shadow-xl overflow-hidden border border-[#e7dbc9]">

        {/* HEADER */}
        <div className="bg-[#d7b273] text-white py-4 px-5 flex items-center gap-3 shadow-md">
          <span className="text-xl cursor-pointer">←</span>
          <div>
            <h2 className="text-lg font-semibold">Tiny Martabak Admin</h2>
            <p className="text-sm opacity-90">Online</p>
          </div>
        </div>

        {/* CHAT AREA */}
        <div className="p-4 h-[420px] overflow-y-auto bg-[#f6f1e8]">

          {/* Bot Bubble */}
          <div className="flex justify-start mb-3">
            <div className="bg-white px-4 py-3 rounded-2xl shadow-sm border border-[#e0d5c8] max-w-[80%] text-[#4a2f1b]">
              Hai! Selamat datang 👋  
              Ketik 'TinyMini' untuk diarahkan ke kontak kami!
              Lakukan pemesanan melalui kontak yang tersedia. Terima kasih!
            </div>
          </div>
        </div>

        {/* INPUT AREA */}
        <form
          onSubmit={handleWhatsApp}
          className="bg-white flex items-center gap-3 p-3 border-t"
        >
          {/* Hidden Name (opsional) */}
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="hidden"
          />

          {/* TEXTAREA */}
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="1"
            placeholder="Ketik pesan..."
            className="flex-1 border border-[#e6d3ad] rounded-xl p-2 bg-[#fffdf8] outline-none resize-none focus:ring-2 focus:ring-[#d7b273]"
            required
          />

          {/* KIRIM BUTTON */}
          <button
            type="submit"
            className="bg-[#d7b273] text-white p-3 rounded-full hover:bg-[#e5c27a] transition inline-flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </form>

      </div>
    </div>
  );
}

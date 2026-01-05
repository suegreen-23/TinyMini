// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();

  /* ==================================================
        MENU REKOMENDASI — STATIC (TIDAK AMBIL FIRESTORE)
  ================================================== */
  const recommendedMenus = [
    { id: 1, name: "Martabak Coklat", price: 15000, imageUrl: "/terbul.jpg" },
    { id: 2, name: "Martabak Keju", price: 18000, imageUrl: "/terbul.jpg" },
    { id: 3, name: "Martabak Nutella", price: 20000, imageUrl: "/terbul.jpg" },
  ];

  /* ==================================================
                ALASAN MEMILIH KAMI
  ================================================== */
  const reasons = [
    {
      icon: "✨",
      title: "Bahan Premium",
      description: "Menggunakan bahan pilihan berkualitas tinggi untuk cita rasa terbaik"
    },
    {
      icon: "👨‍🍳",
      title: "Chef Berpengalaman",
      description: "Dibuat oleh chef profesional dengan pengalaman puluhan tahun"
    },
    {
      icon: "🕐",
      title: "Selalu Segar",
      description: "Diproduksi fresh setiap hari untuk kesegaran maksimal"
    },
    {
      icon: "💯",
      title: "Harga Terjangkau",
      description: "Kualitas premium dengan harga yang bersahabat di kantong"
    }
  ];

  /* ==================================================
                    RATING SYSTEM (STAR)
  ================================================== */
  const [ratings, setRatings] = useState([]);
  const [form, setForm] = useState({
    name: "",
    review: "",
    stars: 5,
  });

  // Klik bintang ubah rating
  const handleStarClick = (value) => {
    setForm({ ...form, stars: value });
  };

  // Submit ulasan
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.review) return;

    setRatings([form, ...ratings]);
    setForm({ name: "", review: "", stars: 5 });
  };

  /* ==================================================
                  SLIDER SETTING (ULASAN)
  ================================================== */
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
  };

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 md:py-24 bg-gradient-to-br from-[#F5EDE0] via-[#FAF3E8] to-[#FFF8F0] overflow-hidden">
        
        {/* Subtle Glow Effects */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.35, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-[-80px] right-[-80px] w-[260px] h-[260px] bg-[#D4AF37] opacity-20 blur-[100px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.4, 0.25]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-[-90px] left-[-90px] w-[300px] h-[300px] bg-[#8B7355] opacity-15 blur-[120px] rounded-full" 
        />

        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl space-y-5 text-center md:text-left relative z-10"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold leading-tight text-[#5D4E37]"
          >
            Martabak Manis Premium 
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base md:text-lg text-[#8B7355] leading-relaxed"
          >
            Lembut, manis, dan mewah — nikmati sensasi martabak terbaik dari{" "}
            <strong className="text-[#D4AF37] font-bold">TINY MINI</strong>.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex items-center justify-center md:justify-start gap-4 pt-2"
          >
            <button
              onClick={() => navigate("/order")}
              className="bg-[#D4AF37] text-white px-7 py-3 rounded-lg font-semibold hover:bg-[#C19A2E] transition-all shadow-md"
            >
              Pesan Sekarang
            </button>
            <button
              onClick={() => navigate("/about")}
              className="border-2 border-[#D4AF37] text-[#5D4E37] px-7 py-3 rounded-lg font-semibold hover:bg-[#D4AF37] hover:text-white transition-all"
            >
              Pelajari Lebih
            </button>
          </motion.div>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          src="./image/tinymini.png"
          alt="Martabak Premium"
          className="w-[380px] md:w-[480px] max-h-[360px] md:max-h-[480px] object-contain drop-shadow-xl mt-8 md:mt-0"
        />
      </section>

      {/* ================= TENTANG KAMI ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#5D4E37] mb-3">
              Tentang Kami
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="./image/tinymini.png"
                alt="Tentang TINY MINI"
                className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold text-[#5D4E37]">
                TINY MINI Martabak Premium
              </h3>
              <p className="text-[#8B7355] leading-relaxed text-justify">
                Sejak tahun 2020, TINY MINI telah menjadi pilihan utama pecinta martabak manis di Malang. 
                Kami berkomitmen menghadirkan martabak dengan kualitas premium menggunakan bahan-bahan 
                pilihan terbaik dan resep rahasia turun-temurun.
              </p>
              <p className="text-[#8B7355] leading-relaxed text-justify">
                Setiap martabak dibuat dengan penuh cinta dan perhatian detail, memastikan setiap gigitan 
                memberikan pengalaman rasa yang tak terlupakan. Dari tekstur yang lembut hingga topping 
                yang melimpah, kami selalu mengutamakan kepuasan pelanggan.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => navigate("/about")}
                  className="bg-[#D4AF37] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#C19A2E] transition-all shadow-md"
                >
                  Selengkapnya
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= KENAPA MEMILIH KAMI ================= */}
      <section className="py-16 bg-gradient-to-b from-[#FAF3E8] to-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#5D4E37] mb-3">
              Kenapa Memilih Kami?
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-[#F5EDE0]"
              >
                <div className="text-5xl mb-4 text-center">{reason.icon}</div>
                <h4 className="text-lg font-bold text-[#5D4E37] text-center mb-2">
                  {reason.title}
                </h4>
                <p className="text-sm text-[#8B7355] text-center leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MENU REKOMENDASI ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-[#5D4E37] mb-3">
              Menu Rekomendasi
            </h3>
            <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full mb-2"></div>
            <p className="text-[#8B7355]">Pilihan terbaik dari kami untuk Anda</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {recommendedMenus.map((m, index) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-[#F5EDE0] overflow-hidden"
              >
                <div className="overflow-hidden">
                  <img
                    src={m.imageUrl}
                    alt={m.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-xl font-bold text-[#5D4E37] mb-2">{m.name}</h4>
                  <p className="text-2xl font-bold text-[#D4AF37] mb-3">
                    Rp {m.price.toLocaleString()}
                  </p>
                  <button className="w-full bg-[#D4AF37] text-white py-2.5 rounded-lg font-semibold hover:bg-[#C19A2E] transition-all">
                    Pesan Sekarang
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REVIEW SECTION ================= */}
      <section className="py-16 bg-gradient-to-b from-[#FAF3E8] to-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          
          {/* Review Form */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-md border border-[#F5EDE0]"
          >
            <h3 className="text-2xl font-bold text-[#5D4E37] mb-6">
              Beri Ulasan
            </h3>

            <form className="space-y-4" onSubmit={handleReviewSubmit}>
              <input
                className="w-full p-3 border-2 border-[#F5EDE0] rounded-lg focus:border-[#D4AF37] focus:outline-none transition-colors"
                value={form.name}
                placeholder="Nama Anda"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <textarea
                className="w-full p-3 border-2 border-[#F5EDE0] rounded-lg h-28 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                value={form.review}
                placeholder="Ceritakan pengalaman Anda..."
                onChange={(e) => setForm({ ...form, review: e.target.value })}
              />

              {/* Bintang */}
              <div className="flex gap-2 text-3xl justify-center py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => handleStarClick(star)}
                    className={`cursor-pointer transition-all hover:scale-110 ${
                      star <= form.stars ? "text-[#D4AF37]" : "text-gray-300"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              <button className="w-full bg-[#D4AF37] text-white py-3 rounded-lg font-semibold hover:bg-[#C19A2E] transition-all shadow-md">
                Kirim Ulasan
              </button>
            </form>
          </motion.div>

          {/* Review Slider */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-md border border-[#F5EDE0]"
          >
            <h3 className="text-2xl font-bold text-[#5D4E37] text-center mb-6">
              Ulasan Pelanggan
            </h3>

            {ratings.length ? (
              <Slider {...sliderSettings}>
                {ratings.map((r, i) => (
                  <div key={i} className="px-2">
                    <div className="bg-[#FAF3E8] p-6 rounded-xl border border-[#F5EDE0]">
                      <p className="italic text-[#5D4E37] mb-3">"{r.review}"</p>
                      <p className="my-2 text-[#D4AF37] text-2xl text-center">
                        {"★".repeat(r.stars)}
                      </p>
                      <p className="font-bold text-[#5D4E37] text-center">{r.name}</p>
                    </div>
                  </div>
                ))}
              </Slider>
            ) : (
              <div className="text-center py-10">
                <p className="text-5xl mb-3">⭐</p>
                <p className="text-[#8B7355]">Belum ada ulasan. Jadilah yang pertama!</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ================= MAPS ================= */}
      <section className="py-16 bg-[#5D4E37] text-center text-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#F5EDE0]">
              Kunjungi Kami
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full mb-6"></div>
            <p className="text-lg mb-8 text-[#F5EDE0]">
              Temukan lokasi kami di <strong className="text-[#D4AF37]">SMKN 8 Malang</strong>
            </p>

            <a
              href="https://www.google.com/maps/place/SMKN+8+Malang/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#D4AF37] text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-[#C19A2E] transition-all mb-10"
            >
              Lihat di Google Maps
            </a>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-xl border-4 border-[#D4AF37]"
            >
              <iframe
                className="w-full h-[400px]"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.786588204545!2d112.65975887476083!3d-7.937283992084923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd6285010a6f3eb%3A0xa9e60a71c82666a0!2sSMKN%208%20Malang!5e0!3m2!1sid!2sid!4v1730414543305!5m2!1sid!2sid"
                loading="lazy"
                allowFullScreen=""
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#3E352E] text-center text-[#F5EDE0] py-6">
        <p className="font-semibold">© 2025 Martabak Manis Premium TINY MINI</p>
        <p className="text-sm mt-1 text-[#D4AF37]">Dibuat dengan cinta dan martabak</p>
      </footer>
    </>
  );
}
"use client";

import { useEffect, useRef } from "react";

export default function AboutSection() {
  /* ==========================================================
     🔹 cardsRef menyimpan referensi DOM dari semua card
        - digunakan agar bisa di-observe satu per satu oleh IntersectionObserver
        - animasi berjalan hanya ketika card muncul di layar

     contoh struktur internal:
       cardsRef.current = [divVisi, divMisi, divKeunggulan, divKomitmen]
     =========================================================== */
  const cardsRef = useRef<HTMLDivElement[]>([]);

  /* ==========================================================
     🔹 useEffect → menjalankan logika setelah komponen muncul
     🔹 IntersectionObserver:
         - memantau apakah sebuah elemen masuk ke viewport (layar)
         - saat elemen terlihat >= 20% → tambahkan animasi

     threshold: 0.2
       → 20% dari elemen terlihat baru animasi aktif
     =========================================================== */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Jika elemen terlihat → tambahkan class animasi
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide"); // animasi slide (buatan Tailwind)
            entry.target.classList.add("opacity-100");   // fade in
          }
        });
      },
      { threshold: 0.2 }
    );

    // Observe seluruh card yang sudah tersimpan dalam cardsRef
    cardsRef.current.forEach((el) => el && observer.observe(el));
  }, []);

  /* ==========================================================
     🔹 addRef → dipakai untuk memasukkan DOM element ke array ref
     =========================================================== */
  const addRef = (el: HTMLDivElement | null, index: number) => {
    if (el) cardsRef.current[index] = el;
  };

  return (
    <section id="About" className="mt-10 text-black">

      {/* ======================================================
         🔹 Judul utama section About Us
         ====================================================== */}
      <h2 className="text-center text-2xl font-bold mb-5">About Us</h2>

      {/* ======================================================
         🔹 Paragraf utama
         - sudah langsung muncul dengan animasi slide pertama
         - max-w-3xl → agar teks tidak melebar di layar besar
         ====================================================== */}
      <p
        className="
          text-justify max-w-3xl mx-auto px-4 py-3 border rounded-xl 
          bg-slate-300 leading-relaxed mb-6 animate-slide
        "
      >
        Belandja adalah platform pemesanan makanan dan minuman yang dirancang
        untuk memudahkan siapa saja menikmati hidangan favorit dengan cepat,
        praktis, dan tanpa ribet. Kami menyediakan berbagai pilihan food & drink
        terbaik, mulai dari snack cepat saji hingga minuman segar.
      </p>

      {/* ======================================================
         🔹 Area scroll horizontal (GESER kiri-kanan)
         - whitespace-nowrap → semua card berbaris horizontal
         - overflow-x-auto → memunculkan scroll horizontal
         - snap-x snap-mandatory → scroll berhenti tepat di card
         - flex gap-4 → jarak antar card
         ====================================================== */}
      <div
        className="
          flex gap-4 overflow-x-auto whitespace-nowrap px-4 py-4 pb-6
          snap-x snap-mandatory scrollbar-thin scrollbar-thumb-gray-400
        "
      >

        {/* ======================================================
           CARD 1 — VISI
           - ref() untuk animasi
           - min-w-[300px] → agar card lebar dan tidak berubah ukuran
        ====================================================== */}
        <div
          ref={(el) => addRef(el, 1)}
          className="
            min-w-[300px] snap-center bg-white border rounded-xl shadow 
            p-4 opacity-0 transition-all duration-700
          "
        >
          <h3 className="font-bold text-lg mb-2">🚀 Misi Kami</h3>
          <ul className="list-disc ml-4 text-sm text-justify">
            <li>Pengalaman pemesanan cepat & praktis.</li>
            <li>Pilihan hidangan berkualitas.</li>
            <li>Mendukung UMKM kuliner lokal.</li>
            <li>Situs yang stabil & user-friendly.</li>
          </ul>
        </div>

        {/* ======================================================
           CARD 3 — KEUNGGULAN
        ====================================================== */}
        <div
          ref={(el) => addRef(el, 2)}
          className="
            min-w-[300px] snap-center bg-white border rounded-xl shadow 
            p-4 opacity-0 transition-all duration-700
          "
        >
          <h3 className="font-bold text-lg mb-2">✨ Keunggulan</h3>
          <ul className="list-disc ml-4 text-sm text-justify">
            <li>Menu lengkap & selalu update.</li>
            <li>Harga terjangkau.</li>
            <li>Akses cepat & ringan.</li>
            <li>Sistem aman & mudah dipahami.</li>
          </ul>
        </div>

        {/* ======================================================
           CARD 4 — KOMITMEN
        ====================================================== */}
        <div
          ref={(el) => addRef(el, 3)}
          className="
            min-w-[300px] snap-center bg-white border rounded-xl shadow 
            p-4 opacity-0 transition-all duration-700
          "
        >
          <h3 className="font-bold text-lg mb-2">❤️ Komitmen Kami</h3>
            <div className="text-sm text-justify">
              berkomitmen memberikan layanan terbaik 
              <p>agar kamu bisa menikmati makanan</p>
               favorit dengan mudah dan nyaman.
            </div>
        </div>
      </div>

          {/* ======================================================
        ⭐ ANIMASI BINTANG 5 — RATING
        - Animasi fade + scale saat muncul
        - justify-center agar rapi di tengah
        - gap-2 untuk jarak antar bintang
        - animate-star custom dibuat di CSS Tailwind
    ====================================================== */}
    <div className="flex justify-center mt-6 mb-4 gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          style={{ animationDelay: `${i * 0.2}s` }}
          className="text-yellow-400 text-3xl opacity-0 animate-star"
        >
          ★
        </span>
      ))}
    </div>

    </section>
  );
}

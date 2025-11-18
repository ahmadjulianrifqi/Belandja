"use client";

import { Mail, Phone, Send, MessageCircle, Github, Instagram, Facebook, Linkedin } from "lucide-react";
import Image from "next/image";

export default function ContactSection() {
  return (
    <section id="Contact" className="mt-16 px-4">

      {/* =============================================================
          🔹 TITLE
      ============================================================= */}
      <h2 className="text-center text-3xl font-bold mb-8 text-black">Contact Us</h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">

        {/* =============================================================
            🔹 LEFT: PROFILE + MAIN CONTACT BUTTONS
            - Neumorphism card (soft shadow inward/outward)
        ============================================================= */}
        <div
          className="
            p-6 rounded-3xl bg-gray-200
            shadow-[8px_8px_16px_#bebebe,-8px_-8px_16px_#ffffff]
          "
        >
          {/* Avatar + Nama */}
          <div className="flex flex-col items-center text-center mb-5 text-black">
            {/* Avatar default — nanti kamu ganti manual */}
            <Image
              src="/profil/profil.jpg"
              width={120}
              height={120}
              alt="Foto Profile"
              className="rounded-full shadow-lg"
            />
            <h3 className="text-xl font-semibold mt-4">Ahmad Julian Rifqi</h3>
            <p className="text-sm text-gray-600">FullStack • Developer • Support</p>
          </div>

          {/* CONTACT BUTTONS */}
          <div className="space-y-3">

            {/* WhatsApp */}
            <a
              href="https://wa.me/6282316110164"
              target="_blank"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-emerald-400 bg-gray-300 hover:bg-gray-400 transition shadow border"
            >
              <Phone size={20} /> WhatsApp
            </a>

            {/* Email */}
            <a
              href="mailto:ahmadjulianrifqi123@gmail.com"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 bg-gray-300 hover:bg-gray-400 transition shadow border"
            >
              <Mail size={20} /> Email
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/julian"
              target="_blank"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-blue-600 bg-gray-300 hover:bg-gray-400 transition shadow border"
            >
              <MessageCircle size={20} /> Telegram
            </a>

          </div>

          {/* SOCIAL MEDIA ICONS */}
          <div className="flex justify-center gap-5 mt-6 text-blue-400">
            <a href="https://github.com/ahmadjulianrifqi" target="_blank">
              <Github className="hover:text-gray-600 transition" />
            </a>
            <a href="https://www.instagram.com/ahmad_julian_rifqi?igsh=MXU0aWY2Mm1vZWlldg==" target="_blank">
              <Instagram className="hover:text-gray-600 transition" />
            </a>
            <a href="https://www.facebook.com/share/17auEJHT2z/" target="_blank">
              <Facebook className="hover:text-gray-600 transition" />
            </a>
            <a href="https://www.linkedin.com/in/ahmad-julian-rifqi-256687312" target="_blank">
              <Linkedin className="hover:text-gray-600 transition" />
            </a>
          </div>
        </div>

        {/* =============================================================
            🔹 RIGHT: SEND MESSAGE FORM
            - Tidak ke database
            - Menggunakan mailto untuk kirim langsung ke email
        ============================================================= */}
        <form
          action="mailto:ahmadjulianrifqi123@gmail.com"
          method="POST"
          encType="text/plain"
          className="
            p-6 rounded-3xl bg-gray-200
            shadow-[8px_8px_16px_#bebebe,-8px_-8px_16px_#ffffff]
            space-y-4
          "
        >
          <h3 className="text-xl font-semibold mb-2 text-gray-700">Send a Message</h3>

          <input
            name="name"
            required
            placeholder="Your name"
            className="text-white w-full px-4 py-3 rounded-xl bg-gray-300 outline-none shadow-inner"
          />

          <input
            name="email"
            required
            placeholder="Your email"
            className="text-white w-full px-4 py-3 rounded-xl bg-gray-300 outline-none shadow-inner"
          />

          <textarea
            name="message"
            required
            placeholder="Your message..."
            rows={5}
            className="text-white w-full px-4 py-3 rounded-xl bg-gray-300 outline-none shadow-inner"
          ></textarea>

          <button
            type="submit"
            className="
              w-full flex items-center justify-center gap-2
              bg-gray-400 text-white py-3 rounded-xl
              hover:bg-gray-500 transition shadow
            "
          >
            <Send size={18} /> Send
          </button>
        </form>
      </div>
    </section>
  );
}

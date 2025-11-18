"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";

const sections = ["Home", "About", "Contact"];

export default function Navbar({ user }: { user: any }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [dropdown, setDropdown] = useState(false);

  // Smooth scroll + update active menu
  useEffect(() => {
    const handleScroll = () => {
      let current = "Home";

      sections.forEach((sec) => {
        const el = document.getElementById(sec);
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        if (top <= 150) current = sec;
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    setOpen(false);
    if (!el) return;

    window.scrollTo({
      top: el.offsetTop - 70,
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="p-3 flex justify-between items-center container mx-auto">
        <Link href="/" className="text-2xl font-bold text-black">
          Belandja
        </Link>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-black"
          onClick={() => setOpen((p) => !p)}
        >
          {open ? "✖" : "☰"}
        </button>

        {/* NAV MENU */}
        <div
          className={`flex-col md:flex-row md:flex gap-4 items-center
          absolute md:static bg-white left-0 right-0 top-14 shadow-md md:shadow-none
          p-4 md:p-0 transition-all duration-300 
          ${open ? "flex" : "hidden md:flex"}`}
        >
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => scrollTo(sec)}
              className={`${
                active === sec ? "text-indigo-700 font-bold" : "text-black"
              } hover:text-indigo-600`}
            >
              {sec}
            </button>
          ))}

          <Link href="/cart" className="text-black hover:text-indigo-700">
            Pesanan
          </Link>

          {/* IF USER LOGIN */}
          {user ? (
            <div className="relative">
              {/* Profile Picture */}
              <button
                onClick={() => setDropdown((p) => !p)}
                className="flex items-center gap-2"
              >
                <img
                  src={`https://ui-avatars.com/api/?name=${user.name}&background=random`}
                  alt="avatar"
                  className="w-9 h-9 rounded-full border"
                />
              </button>

              {/* DROPDOWN MENU */}
              {dropdown && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md p-2 text-black z-50">
                  <Link
                    href="/profile"
                    className="block px-2 py-1 hover:bg-gray-100 rounded"
                    onClick={() => setDropdown(false)}
                  >
                    Profil
                  </Link>
                  
                  {user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      className="block px-2 py-1 hover:bg-gray-100 rounded"
                      onClick={() => setDropdown(false)}
                    >
                      Admin
                    </Link>
                  )}

                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="w-full text-left px-2 py-1 text-red-600 hover:bg-gray-100 rounded"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            // IF USER BELUM LOGIN → SWITCH Login + Register
            <>
              <Link href="/login" className="text-black hover:text-indigo-700">
                Login
              </Link>

              <Link
                href="/register"
                className="text-black hover:text-indigo-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

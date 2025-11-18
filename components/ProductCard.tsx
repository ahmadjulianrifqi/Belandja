"use client";

import Image from "next/image";
import { Product } from "@prisma/client";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const [loading, setLoading] = useState(false);

  async function addToCart() {
    setLoading(true);

    const res = await fetch("/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id }),
    });

    setLoading(false);

    if (res.ok) {
      alert("Berhasil ditambahkan ke keranjang!");
    } else {
      alert("Gagal menambahkan ke keranjang");
    }
  }

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition p-3">
      <div className="overflow-hidden rounded-lg">
        <Image
          src={product.image ?? "/placeholder-food.jpg"}
          alt={product.name}
          width={600}
          height={320}
          className="object-cover w-full h-40"
        />
      </div>

      <div className="flex justify-between items-center mt-2">
        <p className="font-semibold">{product.name}</p>
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            product.type === "food"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-sky-100 text-sky-700"
          }`}
        >
          {product.type}
        </span>
      </div>

      <p className="text-sm text-gray-600">
        Rp. {product.price.toLocaleString("id-ID")}
      </p>

      <button
        onClick={addToCart}
        disabled={loading}
        className="w-full rounded-lg py-2 mt-2 bg-emerald-500 text-white hover:bg-emerald-600 disabled:opacity-50"
      >
        {loading ? "Menambah..." : "Tambah ke Keranjang"}
      </button>
    </div>
  );
}

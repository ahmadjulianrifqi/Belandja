"use client";

import { useState } from "react";

export default function CartClient({ items, changeQty }) {
  // UI punya state sendiri
  const [data, setData] = useState(items);

  async function updateQty(id, delta) {
    // 1. UPDATE UI LANGSUNG
    setData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + delta }
          : item
      ).filter(i => i.quantity > 0) // hapus jika quantity jadi 0
    );

    // 2. KIRIM ke server (database diupdate)
    await changeQty(id, delta);
  }

  const total = data.reduce((a, it) => a + it.product.price * it.quantity, 0);

  return (
    <div className="space-y-2">
      {data.map(ci => (
        <div key={ci.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
          <span>{ci.product.name}</span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQty(ci.id, -1)}
              className="px-2 rounded bg-slate-200"
            >
              -
            </button>

            <span>{ci.quantity}</span>

            <button
              onClick={() => updateQty(ci.id, +1)}
              className="px-2 rounded bg-slate-200"
            >
              +
            </button>

            <span className="w-36 text-right">
              Rp. {(ci.product.price * ci.quantity).toLocaleString("id-ID")}
            </span>
          </div>
        </div>
      ))}

      <div className="bg-emerald-100 p-3 rounded font-bold flex justify-between">
        <span>Total</span>
        <span>Rp. {total.toLocaleString("id-ID")}</span>
      </div>
    </div>
  );
}

"use client";

import useEditProfile from "./EditClient";

export default function ClientProfile({ dbUser, save, orders = [] }) {
  const { editMode, enableEdit, disableEdit } = useEditProfile();

  return (
    <div className="space-y-6">
      {/* Profil User */}
      <div className="bg-white shadow-sm rounded-xl p-6 max-w-4xl mx-auto text-black">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gray-300 flex justify-center items-center text-black text-2xl font-bold">
              {dbUser.name?.split(" ").map(n => n[0]).join("").toUpperCase()}
            </div>
            <div>
              <p className="text-2xl font-semibold">{dbUser.name}</p>
              <span className="text-sm">{dbUser.email}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 text-gray-700 text-sm space-y-1">
          {!editMode && (
            <>
              <p><b>No HP:</b> {dbUser.phone || "-"}</p>
              <p><b>Alamat:</b> {dbUser.address || "-"}</p>
              <button
                className="mt-3 px-4 py-1 bg-slate-200 rounded hover:bg-slate-300 text-sm"
                onClick={enableEdit}
              >
                Edit Profil
              </button>
            </>
          )}

          {editMode && (
            <form action={save} className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
              <input name="name" defaultValue={dbUser.name ?? ""} className="p-2 border rounded" />
              <input name="phone" defaultValue={dbUser.phone ?? ""} className="p-2 border rounded" />
              <input name="address" defaultValue={dbUser.address ?? ""} className="p-2 border rounded md:col-span-2" />
              <div className="flex gap-2 mt-2">
                <button className="px-4 py-2 bg-emerald-500 text-white rounded">Simpan</button>
                <button type="button" onClick={disableEdit} className="px-4 py-2 bg-gray-400 text-white rounded">Batal</button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Riwayat Pesanan */}
      <div className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-xl font-bold text-gray-600">Riwayat Pesanan</h2>
        {orders.length === 0 && <p>Belum ada pesanan.</p>}
        {orders.map(order => (
          <div key={order.id} className="border p-4 rounded bg-white text-black">
            <p><b>Order ID:</b> {order.id}</p>
            <p><b>Tanggal:</b> {new Date(order.createdAt).toLocaleString("id-ID")}</p>
            <p><b>Total:</b> Rp. {order.total.toLocaleString("id-ID")}</p>
            <ul>
              {order.items.map(item => (
                <li key={item.id}>
                  {item.name} x {item.quantity} = Rp. {(item.price * item.quantity).toLocaleString("id-ID")}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

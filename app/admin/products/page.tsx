import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminProducts(){
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Produk</h2>
        <Link href="/admin/products/new" className="bg-emerald-500 text-white px-3 py-2 rounded">Tambah</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <div className="font-semibold">{p.name}</div>
            <div>Rp. {p.price.toLocaleString("id-ID")}</div>
            <div className="text-sm text-gray-500">{p.type} · stok: {p.stock}</div>
            <div className="mt-2 flex gap-2">
              <Link href={`/admin/products/${p.id}/edit`} className="px-2 py-1 bg-blue-500 text-white rounded">Edit</Link>
              <form action={async ()=>{ 'use server'; await prisma.product.delete({ where: { id: p.id } }); }}>
                <button className="px-2 py-1 bg-red-500 text-white rounded">Hapus</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

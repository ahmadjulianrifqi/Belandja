import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default function NewProduct(){
  async function create(formData: FormData){ 'use server';
    const name = String(formData.get('name')||'').trim();
    const price = Number(formData.get('price')||0);
    const type = String(formData.get('type')||'food');
    const image = String(formData.get('image')||'');
    const stock = Number(formData.get('stock')||0);
    if(!name || !Number.isFinite(price)) return;
    await prisma.product.create({ data: { name, price, type: type as any, image, stock } });
    redirect('/admin/products');
  }
  return (
    <form action={create} className="bg-white p-6 rounded shadow space-y-3 max-w-md">
      <h3 className="font-semibold text-lg">Tambah Produk</h3>
      <input name="name" placeholder="Nama" className="w-full p-2 border rounded" />
      <input type="number" name="price" placeholder="Harga" className="w-full p-2 border rounded" />
      <select name="type" className="w-full p-2 border rounded">
        <option value="food">Food</option><option value="drink">Drink</option>
      </select>
      <input name="image" placeholder="URL Gambar" className="w-full p-2 border rounded" />
      <input type="number" name="stock" placeholder="Stok" className="w-full p-2 border rounded" />
      <button className="bg-emerald-500 text-white px-4 py-2 rounded">Simpan</button>
    </form>
  );
}

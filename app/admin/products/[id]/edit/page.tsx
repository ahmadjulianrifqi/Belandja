import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function EditProduct({ params }:{ params:{ id:string } }){
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if(!product) return <div>Produk tidak ditemukan.</div>;

  async function update(formData: FormData){ 'use server';
    const name = String(formData.get('name')||'').trim();
    const price = Number(formData.get('price')||0);
    const type = String(formData.get('type')||'food');
    const image = String(formData.get('image')||'');
    const stock = Number(formData.get('stock')||0);
    await prisma.product.update({ where: { id: params.id }, data: { name, price, type: type as any, image, stock } });
    redirect('/admin/products');
  }

  return (
    <form action={update} className="bg-white p-6 rounded shadow space-y-3 max-w-md">
      <h3 className="font-semibold text-lg">Edit Produk</h3>
      <input name="name" defaultValue={product.name} className="w-full p-2 border rounded" />
      <input type="number" name="price" defaultValue={product.price} className="w-full p-2 border rounded" />
      <select name="type" defaultValue={product.type} className="w-full p-2 border rounded">
        <option value="food">Food</option><option value="drink">Drink</option>
      </select>
      <input name="image" defaultValue={product.image||''} className="w-full p-2 border rounded" />
      <input type="number" name="stock" defaultValue={product.stock} className="w-full p-2 border rounded" />
      <button className="bg-emerald-500 text-white px-4 py-2 rounded">Update</button>
    </form>
  );
}

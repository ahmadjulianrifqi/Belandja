import { prisma } from "@/lib/prisma";
export default async function AdminDashboard(){
  const menuCount = await prisma.product.count();
  const orderCount = await prisma.order.count();
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Dashboard Admin</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded shadow p-4"><div className="text-sm text-gray-500">Jumlah Menu</div><div className="text-2xl font-bold">{menuCount}</div></div>
        <div className="bg-white rounded shadow p-4"><div className="text-sm text-gray-500">Total Pesanan</div><div className="text-2xl font-bold">{orderCount}</div></div>
      </div>
    </div>
  );
}

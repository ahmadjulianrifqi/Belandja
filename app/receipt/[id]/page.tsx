import { prisma } from "@/lib/prisma";
import PrintButton from "@/components/PrintButton";

export default async function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, user: true }
  });

  if (!order) return <div>Order tidak ditemukan.</div>;

  const fmt = (n: number) => n.toLocaleString("id-ID");

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold text-center mb-3">Struk Pembelian</h2>

      <div className="text-sm text-gray-600 mb-3">
        <div>Order ID: <span className="font-mono">{order.id}</span></div>
        <div>Pengguna: {order.user.email}</div>
        <div>Tanggal: {new Date(order.createdAt).toLocaleString("id-ID")}</div>
        <div>Metode: {order.paymentMethod}</div>
        <div>Status: {order.status}</div>
      </div>

      <div className="divide-y">
        {order.items.map((it) => (
          <div key={it.id} className="py-2 flex justify-between">
            <span>{it.name} × {it.quantity}</span>
            <span>
              Rp. {fmt(it.price)} × {it.quantity} ={" "}
              <b>Rp. {fmt(it.price * it.quantity)}</b>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 text-right font-bold">Total: Rp. {fmt(order.total)}</div>

      <div className="flex justify-between mt-5">
        <PrintButton />
      </div>
    </div>
  );
}

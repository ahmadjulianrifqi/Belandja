// app/order/[id]/page.tsx
import { prisma } from "@/lib/prisma";

interface OrderPageProps {
  params: { id: string } | Promise<{ id: string }>;
}

export default async function OrderPage(props: OrderPageProps) {
  const { params } = props;
  const { id: orderId } = await params; // <- unwrap promise

  if (!orderId) return <div>Order ID tidak tersedia</div>;

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });

  if (!order) return <div>Order tidak ditemukan</div>;

  const orderDate = new Date(order.createdAt).toLocaleString("id-ID");

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow space-y-4">
      <h1 className="text-2xl font-bold">Nota Pembelian</h1>
      <p><b>Order ID:</b> {order.id}</p>
      <p><b>Tanggal:</b> {orderDate}</p>
      <p><b>Total:</b> Rp. {order.total.toLocaleString("id-ID")}</p>
      <ul className="list-disc pl-5 space-y-1">
        {order.items.map(item => (
          <li key={item.id}>
            {item.name} x {item.quantity} = Rp. {(item.price * item.quantity).toLocaleString("id-ID")}
          </li>
        ))}
      </ul>
    </div>
  );
}

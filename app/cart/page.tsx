import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import CartClient from "./CartClient";
import { checkout } from "./actions"; // hanya checkout
import Link from "next/link";
import { redirect } from "next/navigation";

// ================================
// SERVER ACTION: changeQty
// ================================
export async function changeQtyServer(id: string, delta: number) {
  "use server";
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id;
  if (!userId) return { ok: false };

  const item = await prisma.cartItem.findUnique({ where: { id } });
  if (!item || item.userId !== userId) return { ok: false };

  const next = item.quantity + delta;
  if (next <= 0) {
    await prisma.cartItem.delete({ where: { id } });
  } else {
    await prisma.cartItem.update({ where: { id }, data: { quantity: next } });
  }
  return { ok: true };
}

// ================================
// SERVER ACTION: checkout
// ================================
async function doCheckout(formData: FormData) {
  "use server";
  const payment = formData.get("pay") as string;
  if (!payment) throw new Error("Payment method required");
  const res = await checkout(payment);
  redirect(`/order/${res.orderId}`);
}

// ================================
// PAGE
// ================================
export default async function CartPage() {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;
  if (!user) redirect("/login");

  const items = await prisma.cartItem.findMany({
    where: { userId: user.id },
    include: { product: true },
  });

  return (
    <div className="space-y-4 text-black">
      <h2 className="text-2xl font-bold">Keranjang</h2>

      <CartClient items={items} changeQty={changeQtyServer} />

      <Link
        href="/"
        className="px-4 py-2 rounded ring-1 ring-emerald-500 text-emerald-600 inline-block"
      >
        Tambah Belanja
      </Link>

      <form action={doCheckout} className="mt-4">
        <select name="pay" className="border rounded p-2 mb-2">
          <optgroup label="Bank">
            <option value="BCA">BCA</option>
            <option value="BRI">BRI</option>
            <option value="Mandiri">Mandiri</option>
            <option value="Muamalat">Muamalat</option>
          </optgroup>
          <optgroup label="E-Wallet">
            <option value="OVO">OVO</option>
            <option value="Dana">Dana</option>
            <option value="ShopeePay">ShopeePay</option>
            <option value="GoPay">GoPay</option>
          </optgroup>
          <option value="QRIS">QRIS</option>
          <option value="COD">COD</option>
        </select>
        <button className="bg-emerald-500 text-white px-4 py-2 rounded">Bayar Sekarang</button>
      </form>
    </div>
  );
}

"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth"; // <= harus ada
import { authOptions } from "@/lib/auth";     // <= harus ada

export async function checkout(payment: string) {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;
  if (!user?.id) throw new Error("Unauthorized");

  const items = await prisma.cartItem.findMany({
    where: { userId: user.id },
    include: { product: true },
  });

  if (!items.length) throw new Error("Cart empty");

  const total = items.reduce((acc, it) => acc + it.product.price * it.quantity, 0);

  const order = await prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        userId: user.id,
        total,
        paymentMethod: payment as any,
        status: "completed",
        createdAt: new Date(),
      },
    });

    for (const it of items) {
      await tx.orderItem.create({
        data: {
          orderId: order.id,
          productId: it.productId,
          name: it.product.name,
          price: it.product.price,
          quantity: it.quantity,
        },
      });

      await tx.product.update({
        where: { id: it.productId },
        data: { stock: { decrement: it.quantity } },
      });
    }

    await tx.cartItem.deleteMany({ where: { userId: user.id } });

    return order;
  });

  return { ok: true, orderId: order.id };
}

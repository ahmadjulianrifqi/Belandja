import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TERIMA JSON
  const { productId } = await req.json();

  if (!productId) {
    return NextResponse.json({ error: "ProductId required" }, { status: 400 });
  }

  // CEK ITEM SUDAH ADA DI CART
  const exist = await prisma.cartItem.findUnique({
    where: { userId_productId: { userId: user.id, productId } },
  });

  if (exist) {
    await prisma.cartItem.update({
      where: { id: exist.id },
      data: { quantity: { increment: 1 } },
    });
  } else {
    await prisma.cartItem.create({
      data: {
        userId: user.id,
        productId,
        quantity: 1,
      },
    });
  }

  return NextResponse.json({ success: true });
}

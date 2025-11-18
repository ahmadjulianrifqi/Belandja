import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import ClientProfile from "./ClientProfile";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;
  if (!user) redirect("/login");

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  if (!dbUser) redirect("/login");

  // Ambil riwayat pesanan
  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true }, // relasi sesuai schema
  }) || [];

  // Server action untuk simpan profil
  async function save(formData: FormData) {
    "use server";
    await prisma.user.update({
      where: { id: user.id },
      data: {
        name: String(formData.get("name")),
        phone: String(formData.get("phone")),
        address: String(formData.get("address")),
      },
    });
    redirect("/profile");
  }

  return <ClientProfile dbUser={dbUser} save={save} orders={orders} />;
}

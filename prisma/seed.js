import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@belandja.com";

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin Belandja",
      password: await bcrypt.hash("change-me-now", 12),
      role: "ADMIN",
    },
  });

  const products = [
    {
      name: "Nasi Goreng",
      type: "food",
      price: 25000,
      stock: 20,
      image: "/placeholder-food.jpg",
    },
    {
      name: "Es Teh Manis",
      type: "drink",
      price: 8000,
      stock: 50,
      image: "/placeholder-drink.jpg",
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { name: p.name },
      update: {}, 
      create: p,
    });
  }

  console.log("Seed OK");
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());

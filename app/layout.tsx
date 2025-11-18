import "./globals.css";
import { ReactNode } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Navbar from "@/components/Navbar";

export const metadata = { title: "Belandja", description: "Food & Drink shop" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;

  return (
    <html lang="id">
      <body className="bg-slate-100 min-h-screen scroll-smooth">
        <Navbar user={user} />
        <main className="pt-20 container mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}

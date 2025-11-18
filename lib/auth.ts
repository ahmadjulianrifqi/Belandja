import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
      async authorize(creds) {
        const email = creds?.email?.toString().toLowerCase().trim();
        const password = creds?.password?.toString() ?? "";
        if (!email || !password) return null;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;
        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return null;
        return { id: user.id, email: user.email, name: user.name ?? user.email, role: user.role } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) { 
      if (user) {
        token.role = (user as any).role;
      }
      return token; 
    },
    async session({ session, token }) { 
      (session.user as any).id = token.sub; 
      (session.user as any).role = token.role; 
      return session; 
    }
  },
  pages: { signIn: "/login" },
  secret: process.env.AUTH_SECRET,
};

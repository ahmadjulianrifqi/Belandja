import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ t?: string }>;
}) {
  const params = await searchParams;
  const t = (params?.t ?? "all").toLowerCase();

  const where = t === "all" ? {} : { type: t as any };
  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div id="Home" className="">
      <div className="bg-[url('/hero.jpg')] h-64 bg-cover bg-center rounded-xl overflow-hidden">
        <div className="bg-black/60 h-full flex items-center justify-center">
          <div className="text-center text-white space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold">
              Hungry? Click, Order, Devour!
            </h1>
            <p className="opacity-90">Belanja makanan & minuman favorit kamu.</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col md:flex-row gap-2 justify-around">
        <a className="text-center mx-auto px-4 border-2 rounded-xl bg-slate-400 hover:bg-slate-500" href="/?t=food">Food & snack</a>
        <a className="text-center mx-auto px-4 border-2 rounded-xl bg-slate-400 hover:bg-slate-500" href="/?t=drink">Drink</a>
        <a className="text-center mx-auto px-4 border-2 rounded-xl bg-slate-400 hover:bg-slate-500" href="/?t=all">All</a>
      </div>

      <div className="container mx-auto text-center py-5">
        <div className="text-gray-600 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
      <AboutSection/>
      
      <ContactSection/>

      <div className="p-5">
          <footer className="w-full py-6 mt-12 text-center text-sm text-gray-500 border-t border-gray-200">
            <p>
              © {new Date().getFullYear()} Ahmad Julian Rifqi — All Rights Reserved.
            </p>

            <p className="mt-1">
              Built with ❤️ using Next.js & Tailwind CSS
            </p>
        </footer>
      </div>
    </div>
  );
}

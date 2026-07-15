import Link from "next/link";
import { prisma } from "../lib/prisma";
import ListingCard from "../components/ListingCard";

export const revalidate = 60; // ISR

export default async function Home() {
  const featured = await prisma.listing.findMany({
    where: { isFeatured: true, approved: true },
    include: { images: true },
    orderBy: { createdAt: "desc" },
    take: 6
  });

  return (
    <>
      <head>
        <title>FF Marketplace — Buy & Sell Free Fire Accounts</title>
        <meta name="description" content="Buy and sell Free Fire accounts. Secure marketplace with verified listings, chat sellers, favorites, and admin moderation." />
      </head>
      <main className="max-w-6xl mx-auto p-4">
        <section className="mb-6">
          <div className="rounded-lg p-6 card flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold">Free Fire Accounts Marketplace</h1>
              <p className="text-muted mt-2">Fast, secure, and built for gamers. Find premium accounts with high ranks, evo guns, and legendary skins.</p>
              <div className="mt-4 flex gap-2">
                <Link href="/browse" className="px-4 py-2 bg-orange-600 text-black rounded font-semibold">Browse Accounts</Link>
                <Link href="/sell" className="px-4 py-2 border rounded">Sell Account</Link>
              </div>
            </div>
            <div className="w-full md:w-1/3">
              <img src="/hero-graphic.png" alt="Gaming hero" className="w-full rounded" />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Featured Accounts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((l: any) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </section>
      </main>
    </>
  );
}

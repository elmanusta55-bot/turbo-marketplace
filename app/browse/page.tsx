import { prisma } from "../../lib/prisma";
import ListingCard from "../../components/ListingCard";

export default async function Browse({ searchParams }: any) {
  const { priceMin, priceMax, server, rank, evoMin, q } = searchParams ?? {};
  const where: any = { approved: true };

  if (server) where.server = server;
  if (rank) where.rank = rank;
  if (q) where.OR = [{ title: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }];
  if (evoMin) where.evoGuns = { gte: parseInt(evoMin) };
  if (priceMin || priceMax) where.price = {};
  if (priceMin) where.price.gte = parseFloat(priceMin);
  if (priceMax) where.price.lte = parseFloat(priceMax);

  const listings = await prisma.listing.findMany({
    where,
    include: { images: true },
    orderBy: { isFeatured: "desc", createdAt: "desc" },
    take: 48
  });

  return (
    <main className="max-w-6xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-3">Browse Accounts</h1>
      <div className="mb-4 card p-3">
        <form className="grid grid-cols-2 md:grid-cols-6 gap-2">
          <input name="q" placeholder="Search title or description" className="col-span-2 md:col-span-3 px-3 py-2 bg-transparent border rounded" />
          <input name="priceMin" placeholder="Min $" className="px-3 py-2 bg-transparent border rounded" />
          <input name="priceMax" placeholder="Max $" className="px-3 py-2 bg-transparent border rounded" />
          <input name="server" placeholder="Server" className="px-3 py-2 bg-transparent border rounded" />
          <input name="evoMin" placeholder="Min Evo Guns" className="px-3 py-2 bg-transparent border rounded" />
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {listings.map((l: any) => <ListingCard key={l.id} listing={l} />)}
      </div>
    </main>
  );
}

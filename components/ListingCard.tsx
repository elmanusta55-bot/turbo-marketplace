import Link from "next/link";
import Image from "next/image";

export default function ListingCard({ listing }: any) {
  const firstImage = listing.images?.[0]?.url || "/placeholder.png";
  return (
    <Link href={`/listing/${listing.id}`} className="card p-3 block">
      <div className="flex gap-3">
        <div className="w-28 h-20 relative rounded overflow-hidden flex-shrink-0">
          <Image src={firstImage} alt={listing.title} fill className="object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold">{listing.title}</h3>
            <div className="text-orange-400 font-bold">${listing.price}</div>
          </div>
          <div className="text-sm text-muted mt-1">
            Level {listing.level} • {listing.server} • {listing.rank}
          </div>
          <div className="text-xs text-muted mt-2">Evo Guns: {listing.evoGuns} • Legendary Skins: {listing.legendaryGunSkins}</div>
        </div>
      </div>
    </Link>
  );
}

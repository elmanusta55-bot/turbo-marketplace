"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function SellForm() {
  const { data: session } = useSession();
  const router = useRouter();
  const [images, setImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    if (!session) return alert("Sign in to sell an account.");
    setLoading(true);
    const form = new FormData(e.target);

    // Upload images to /api/upload
    const files = Array.from(images).slice(0, 10);
    const uploaded: string[] = [];
    for (const f of files) {
      const up = new FormData();
      up.append("file", f);
      const res = await fetch("/api/upload", { method: "POST", body: up });
      const data = await res.json();
      uploaded.push(data.url);
    }

    form.append("images", JSON.stringify(uploaded));
    const res = await fetch("/api/listings", { method: "POST", body: form });
    if (res.ok) {
      router.push("/profile");
    } else {
      alert("Failed to create listing");
    }
    setLoading(false);
  }

  return (
    <main className="max-w-3xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Sell Free Fire Account</h1>
      <form onSubmit={handleSubmit} className="grid gap-3">
        <input name="title" required placeholder="Title (e.g., Level 80, Heroic Rank)" className="px-3 py-2 bg-transparent border rounded" />
        <div className="grid grid-cols-2 gap-2">
          <input name="price" type="number" required placeholder="Price $" className="px-3 py-2 bg-transparent border rounded" />
          <input name="level" type="number" required placeholder="Level" className="px-3 py-2 bg-transparent border rounded" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input name="server" placeholder="Server" className="px-3 py-2 bg-transparent border rounded" />
          <input name="rank" placeholder="Rank" className="px-3 py-2 bg-transparent border rounded" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <label className="flex items-center gap-2"><input name="elitePass" type="checkbox" /> Elite Pass</label>
          <input name="legendaryGunSkins" type="number" placeholder="Legendary Skins" className="px-3 py-2 bg-transparent border rounded" />
          <input name="evoGuns" type="number" placeholder="Evo Guns" className="px-3 py-2 bg-transparent border rounded" />
        </div>
        <textarea name="description" placeholder="Account description, includes registered phone/email info (if any)" className="px-3 py-2 bg-transparent border rounded h-28" />
        <div>
          <label className="block text-sm text-muted">Images (max 10)</label>
          <input type="file" accept="image/*" multiple onChange={(e) => setImages(Array.from(e.target.files || []))} />
          <div className="text-xs text-muted mt-1">{images.length} images selected</div>
        </div>

        <div className="flex gap-2">
          <button disabled={loading} className="bg-orange-600 text-black px-4 py-2 rounded font-semibold">Create Listing</button>
          <button type="reset" className="px-4 py-2 border rounded">Reset</button>
        </div>
      </form>
    </main>
  );
}

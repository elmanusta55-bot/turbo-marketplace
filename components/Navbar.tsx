"use client";
import Link from "next/link";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  return (
    <nav className="w-full bg-panel border-b border-white/6 p-4 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center text-black font-bold">FF</div>
          <div className="text-lg font-semibold">FF Marketplace</div>
        </Link>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/browse" className="px-3 py-2 rounded hover:bg-white/2">Browse</Link>
          <Link href="/sell" className="bg-orange-600 text-black px-3 py-2 rounded font-semibold">Sell Account</Link>
          {session ? (
            <>
              <Link href="/profile" className="px-3 py-2 rounded">{session.user?.name ?? session.user?.email}</Link>
              <button onClick={() => signOut()} className="px-3 py-2 rounded bg-white/5">Sign out</button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 py-2 rounded">Login</Link>
              <Link href="/register" className="px-3 py-2 rounded bg-white/5">Register</Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <svg width="24" height="24" fill="none" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden mt-3 px-4">
          <Link href="/browse" className="block py-2">Browse</Link>
          <Link href="/sell" className="block py-2">Sell Account</Link>
          <Link href="/login" className="block py-2">Login</Link>
        </div>
      )}
    </nav>
  );
}

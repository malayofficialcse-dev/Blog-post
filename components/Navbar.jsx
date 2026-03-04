"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="glass sticky top-0 z-50 px-8 py-4 flex justify-between items-center bg-black/50">
      <div className="text-2xl font-black bg-neutral-100 text-black px-3 py-1 rounded">
        DC
      </div>
      <div className="flex gap-8 font-medium">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
        <Link href="/admin/login" className="px-4 py-2 bg-white text-black rounded-lg hover:bg-neutral-200 transition-all text-sm font-bold">Admin</Link>
      </div>
    </nav>
  );
}
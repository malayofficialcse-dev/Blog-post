"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <nav className="glass sticky top-4 z-50 mt-4 mx-6 md:mx-12 px-6 py-4 flex justify-between items-center rounded-2xl">
      <Link href="/" className="text-2xl font-black tracking-tighter flex items-center gap-2">
        <span className="bg-primary text-white px-2 py-0.5 rounded-lg">DC</span>
        <span className="hidden sm:inline">DevConnect</span>
      </Link>
      
      <div className="flex items-center gap-4 md:gap-8">
        <div className="hidden md:flex gap-8 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
        </div>

        <div className="flex items-center gap-2 border-l border-border pl-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl bg-muted/20 hover:bg-muted/40 transition-all"
            aria-label="Toggle theme"
          >
            {mounted && (theme === "dark" ? <Sun size={20} /> : <Moon size={20} />)}
          </button>
          
          <Link href="/admin/login" className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-xl hover:opacity-90 transition-all text-sm font-bold">
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline">Portal</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
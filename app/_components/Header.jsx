"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-white/10 bg-black/50 px-6 py-4 backdrop-blur-sm">
      <Link href="/" className="bg-gradient-to-r from-cyan-400 via-[var(--primary)] to-blue-500 bg-clip-text text-xl font-bold text-transparent hover:opacity-90">
        teachix
      </Link>
      <Link
        href="/sign-in"
        className="rounded-lg bg-[var(--primary)] px-5 py-2.5 font-medium text-[var(--primary-foreground)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
      >
        Get Started
      </Link>
    </header>
  );
}
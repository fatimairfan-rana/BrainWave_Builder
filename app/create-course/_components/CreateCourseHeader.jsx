"use client";

import Link from "next/link";

export default function CreateCourseHeader() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/95 px-6 py-4 backdrop-blur-md">
      <Link href="/dashboard" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)]">
        ← Back to Dashboard
      </Link>
      <span className="bg-gradient-to-r from-cyan-400 via-[var(--primary)] to-blue-500 bg-clip-text text-lg font-bold text-transparent">
        teachix
      </span>
      <div className="w-28" />
    </header>
  );
}
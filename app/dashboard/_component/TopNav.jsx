"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/app/_context/AuthContext";
import {
  HiOutlineHome,
  HiOutlineSquare3Stack3D,
  HiOutlineShieldCheck,
  HiOutlineUserCircle,
  HiOutlineAcademicCap,
} from "react-icons/hi2";

const navItems = [
  { name: "Home", path: "/dashboard", icon: <HiOutlineHome className="w-5 h-5" /> },
  { name: "My Courses", path: "/dashboard/courses", icon: <HiOutlineAcademicCap className="w-5 h-5" /> },
  { name: "Explore", path: "/dashboard/explore", icon: <HiOutlineSquare3Stack3D className="w-5 h-5" /> },
  { name: "Upgrade", path: "/dashboard/upgrade", icon: <HiOutlineShieldCheck className="w-5 h-5" /> },
];

export default function TopNav() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/95 px-6 py-4 backdrop-blur-md">
      <Link href="/dashboard" className="flex items-center gap-2">
        <span className="bg-gradient-to-r from-cyan-400 via-[var(--primary)] to-blue-500 bg-clip-text text-xl font-bold text-transparent">
          teachix
        </span>
      </Link>
      <div className="flex items-center gap-1 sm:gap-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-white/5 hover:text-[var(--primary)] ${
              pathname === item.path
                ? "bg-white/10 text-[var(--primary)]"
                : "text-[var(--foreground)]"
            }`}
          >
            {item.icon}
            <span className="hidden sm:inline">{item.name}</span>
          </Link>
        ))}
      </div>
      <div className="relative" ref={ref}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white/5 text-[var(--foreground)] transition-all hover:border-[var(--primary)] hover:bg-white/10"
          aria-label="Profile"
        >
          <HiOutlineUserCircle className="h-6 w-6" />
        </button>
        {open && user && (
          <div className="absolute right-0 mt-2 w-56 rounded-lg border border-[var(--border)] bg-[var(--card)] py-2 shadow-xl">
            <div className="border-b border-[var(--border)] px-4 py-2">
              <p className="truncate text-sm font-medium text-[var(--foreground)]">{user.name}</p>
              <p className="truncate text-xs text-[var(--muted-foreground)]">{user.email}</p>
            </div>
            <Link
              href="/dashboard/profile"
              className="block px-4 py-2 text-sm text-[var(--foreground)] hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              Profile
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-500/10"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
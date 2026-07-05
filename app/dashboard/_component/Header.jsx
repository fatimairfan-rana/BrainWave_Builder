"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/app/_context/AuthContext";
import { HiOutlineUserCircle } from "react-icons/hi2";
import Link from "next/link";

function Header() {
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
    <div className="flex justify-between items-center p-5 shadow-sm">
      <Image src="/favicon.png" width={50} height={50} alt="favicon logo" />
      <div className="relative" ref={ref}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
          aria-label="Profile"
        >
          <HiOutlineUserCircle className="w-6 h-6" />
        </button>
        {open && user && (
          <div className="absolute right-0 mt-2 w-56 rounded-lg border bg-white shadow-lg py-2 z-50">
            <div className="px-4 py-2 border-b">
              <p className="font-medium text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
            <Link
              href="/dashboard/profile"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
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
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Header;
"use client";

import { useAuth } from "@/app/_context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  return (
    <div className="max-w-md">
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      <div className="rounded-lg border bg-white p-4 shadow-sm">
        <p className="text-sm text-gray-500">Name</p>
        <p className="font-medium">{user?.name ?? "—"}</p>
        <p className="text-sm text-gray-500 mt-3">Email</p>
        <p className="font-medium">{user?.email ?? "—"}</p>
      </div>
    </div>
  );
}
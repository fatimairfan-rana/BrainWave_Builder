import React from "react";
import TopNav from "./_component/TopNav";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <TopNav />
      <main className="p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}

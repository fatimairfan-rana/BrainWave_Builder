"use client";

import React from "react";
import { HiOutlineShieldCheck, HiOutlineSparkles } from "react-icons/hi2";

export default function UpgradePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="animate-fade-in-up rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 sm:p-12 [animation-fill-mode:both]">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--primary)]/20 text-[var(--primary)]">
            <HiOutlineShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
            Upgrade your plan
          </h1>
          <p className="mt-4 max-w-xl text-[var(--muted-foreground)]">
            Get unlimited course generation and more features. Upgrade to unlock your full potential.
          </p>
          <div className="mt-10 grid w-full gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 text-left">
              <p className="font-semibold text-[var(--foreground)]">Free</p>
              <p className="mt-2 text-2xl font-bold text-[var(--primary)]">0 / 5 courses</p>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                Create up to 5 courses. Upgrade for unlimited generation.
              </p>
            </div>
            <div className="rounded-xl border-2 border-[var(--primary)] bg-[var(--primary)]/5 p-6 text-left">
              <div className="flex items-center gap-2">
                <HiOutlineSparkles className="h-5 w-5 text-[var(--primary)]" />
                <p className="font-semibold text-[var(--foreground)]">Pro</p>
              </div>
              <p className="mt-2 text-2xl font-bold text-[var(--primary)]">Unlimited</p>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                Unlimited course creation and priority support.
              </p>
              <button
                type="button"
                className="mt-4 w-full rounded-lg bg-[var(--primary)] py-2.5 font-medium text-[var(--primary-foreground)] transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
              >
                Coming soon
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
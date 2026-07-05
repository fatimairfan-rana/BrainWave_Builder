"use client";

import Link from "next/link";
import React from "react";
import VideoBackground from "@/app/_components/VideoBackground";

export default function Dashboard() {
  return (
    <div className="-mx-4 -mt-4 min-h-[calc(100vh-4rem)] sm:-mx-6 sm:-mt-6 lg:-mx-8 lg:-mt-8">
      <VideoBackground className="min-h-[calc(100vh-4rem)] w-full">
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4">
        <p className="animate-fade-in-up mb-2 text-sm font-medium uppercase tracking-wider text-cyan-300/90 [animation-fill-mode:both]">
          Create with AI
        </p>
        <h2 className="animate-fade-in-up mb-6 text-2xl font-semibold text-white sm:text-3xl [animation-delay:0.1s] [animation-fill-mode:both]">
          Hello! Ready to build your course?
        </h2>
        <Link
          href="/create-course"
          className="animate-fade-in-up inline-flex items-center rounded-xl bg-[var(--primary)] px-10 py-5 text-lg font-semibold text-[var(--primary-foreground)] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_rgba(34,211,238,0.45)] [animation-delay:0.2s] [animation-fill-mode:both]"
        >
          Create AI Course
        </Link>
        </div>
      </VideoBackground>
    </div>
  );
}
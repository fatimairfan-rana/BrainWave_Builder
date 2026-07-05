"use client";

import Link from "next/link";
import React from "react";
import VideoBackground from "./VideoBackground";

export default function Hero() {
  return (
    <VideoBackground>
      <section className="flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl [animation-delay:0.1s] [animation-fill-mode:both]">
            AI Course Generator
          </h1>
          <p className="animate-fade-in-up mt-4 text-xl text-cyan-200/90 [animation-delay:0.25s] [animation-fill-mode:both] sm:text-2xl">
            Custom Learning Paths, Powered by AI
          </p>
          <p className="animate-fade-in-up mt-6 text-base text-slate-300/80 [animation-delay:0.4s] [animation-fill-mode:both] sm:text-lg">
            Unlock personalized education with AI-driven course creation. Tailor your learning journey to fit your unique goals and pace.
          </p>
          <div className="animate-fade-in-up mt-10 [animation-delay:0.55s] [animation-fill-mode:both]">
            <Link
              href="/sign-in"
              className="inline-flex items-center rounded-lg bg-[var(--primary)] px-8 py-4 text-base font-semibold text-[var(--primary-foreground)] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(34,211,238,0.4)] focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-black"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </VideoBackground>
  );
}
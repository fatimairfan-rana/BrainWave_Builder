"use client";

import React from "react";
import CourseList from "../_component/CourseList";
import Link from "next/link";

export default function MyCoursesPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-[var(--foreground)]">Your courses</h1>
        <Link
          href="/create-course"
          className="inline-flex w-fit items-center justify-center rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
        >
          + Create AI Course
        </Link>
      </div>
      <CourseList />
    </div>
  );
}
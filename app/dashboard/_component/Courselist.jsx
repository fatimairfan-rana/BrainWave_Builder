"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/app/_context/AuthContext";
import { Button } from "@/components/ui/button";
import { generateCoursePdf } from "@/lib/coursePDF";

export default function CourseList() {
  const { token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/courses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setCourses(data.courses || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [token]);

  const handleDelete = async (courseId) => {
    if (!token || !confirm("Delete this course?")) return;
    try {
      const res = await fetch(`/api/courses/${courseId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchCourses();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <p className="text-sm text-[var(--muted-foreground)] mt-6">Loading courses...</p>;
  if (!courses.length) return (
    <p className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-8 text-center text-[var(--muted-foreground)]">
      No courses yet. Create your first course from the dashboard.
    </p>
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => {
        const layout = course.courseOutput || {};
        const name = course.name || layout.courseName || layout["Course Name"] || "Untitled";
        return (
          <div
            key={course.courseId}
            className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm transition-all hover:border-[var(--primary)]/30"
          >
            <h4 className="font-medium truncate text-[var(--foreground)]">{name}</h4>
            {course.category && (
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">{course.category}</p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--primary)]/10 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                onClick={() => generateCoursePdf(layout, "preview", `${name}.pdf`)}
              >
                Preview
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--primary)]/10 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                onClick={() => generateCoursePdf(layout, "download", `${name}.pdf`)}
              >
                Download
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-500"
                onClick={() => handleDelete(course.courseId)}
              >
                Delete
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
"use client";

import { Button } from '@/components/ui/button';
import React, { useContext, useEffect, useState } from 'react'
import { HiMiniSquares2X2, HiLightBulb, HiClipboardDocument } from "react-icons/hi2";
import SelectCategory from './_components/SelectCategory';
import TopicDescription from './_components/TopicDescription';
import SelectOption from './_components/SelectOption';
import { UserInputContext } from '../_context/UserInputContext';
import LoadingDialog from './_components/LoadingDialog';
import { useAuth } from '@/app/_context/AuthContext';
import { generateCoursePdf } from '@/lib/coursePDF';

function CreateCourse() {
  const StepperOptions = [
    { id: 1, name: 'Category', icons: <HiMiniSquares2X2 /> },
    { id: 2, name: 'Topic & Desc', icons: <HiLightBulb /> },
    { id: 3, name: 'Option', icons: <HiClipboardDocument /> },
  ];

  const { userCourseInput } = useContext(UserInputContext);
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [courseLayout, setCourseLayout] = useState(null);

  const checkStatus = () => {
    if (!userCourseInput) return true;
    if (activeIndex === 0 && !userCourseInput.category) return true;
    if (activeIndex === 1 && !userCourseInput.topic) return true;
    if (activeIndex === 2 &&
        (!userCourseInput.level ||
         !userCourseInput.duration ||
         !userCourseInput.displayVideo ||
         !userCourseInput.noOfChapters)) return true;
    return false;
  }

  useEffect(() => {
    console.log(userCourseInput);
  }, [userCourseInput]);

  const GenerateCourseLayout = async () => {
    setLoading(true);
    setCourseLayout(null);

    const numChapters = Math.max(1, parseInt(userCourseInput?.noOfChapters, 10) || 5);
    const includeVideos = (userCourseInput?.displayVideo || "").toLowerCase() !== "no";
    const level = userCourseInput?.level || "Beginner";
    const duration = userCourseInput?.duration || "1 Hour";
    const category =
      userCourseInput?.category === "Other"
        ? (userCourseInput?.customCategory?.trim() || "General")
        : userCourseInput?.category;
    const courseDescription = (userCourseInput?.description || "").trim();

    const FINAL_PROMPT = `You are creating a detailed course outline. Return valid JSON only with this exact structure:
{
  "courseName": "string",
  "description": "string",
  "chapters": [
    { "chapterName": "string", "about": "string", "duration": "string" }
  ]
}

Rules:
- "description" must be a full course overview: at least 3-4 sentences (80-120 words) explaining what the course covers, who it is for, and what the learner will gain. Write in clear, instructive prose.
- Each chapter must have an "about" field that individually explains that topic in detail: at least 4-6 sentences (100-150 words) per chapter. Explain the main ideas, why they matter, and what the learner will do or understand. Do not use one-line summaries.
- The combined text (description + all chapter "about" fields) must fill at least one full A4 page when rendered; with ${numChapters} chapters the outline will span multiple pages. Write enough that the document is never shorter than one page.
- Course settings: Category: ${category}. Topic: ${userCourseInput?.topic}. Difficulty level: ${level}. Course duration: ${duration}. Include videos in course: ${includeVideos ? "Yes" : "No"}. Number of chapters: exactly ${numChapters}.
- The course MUST match the selected category (${category}). Tailor the content, tone, and structure to this category (e.g. Programming = technical and hands-on, Health = wellness and practice, Creative = projects and expression; for any other category, adapt appropriately).
${courseDescription ? `- The user provided this additional description of what they want in the course. Use it to improve relevance and results:\n"${courseDescription.replace(/"/g, '\\"').replace(/\n/g, ' ')}"\nIncorporate these requirements into the course overview and chapter content where relevant.` : ""}
- You MUST return exactly ${numChapters} chapters. Divide the course content into exactly ${numChapters} chapters; each chapter must have "chapterName", "about", and "duration" (e.g. "15 min" or "1 week" depending on total duration).
- Return ONLY the JSON object. No markdown, no code fences, no extra text.`;

    try {
      const res = await fetch(`${window.location.origin}/api/generate-course`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: FINAL_PROMPT }),
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        console.error("Non-JSON response:", text);
        throw new Error("API did not return JSON");
      }

      const data = await res.json();

      if (!res.ok || !data.layout) {
        const errMsg = data?.message || "Course generation failed";
        console.error("Course generation failed:", errMsg);
        alert(errMsg);
        return;
      }

      let layout = data.layout;
      const chapters = layout?.chapters || layout?.Chapters || [];
      const courseTopic = userCourseInput?.topic || layout?.courseName || layout?.["Course Name"] || "course";

      if (!includeVideos) {
        layout = { ...layout, videos: [] };
        if (Array.isArray(chapters) && chapters.length > 0) {
          layout = { ...layout, chapters: chapters.map((ch) => ({ ...ch, videos: [] })) };
        }
      } else if (Array.isArray(chapters) && chapters.length > 0) {
        const chaptersWithVideos = await Promise.all(
          chapters.map(async (ch) => {
            const chapterTopic = ch.chapterName || ch["Chapter Name"] || ch.title || ch.name || courseTopic;
            try {
              const ytRes = await fetch("/api/youtube", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ topic: `${courseTopic} ${chapterTopic}` }),
              });
              if (ytRes.ok) {
                const ytData = await ytRes.json();
                if (Array.isArray(ytData.videos) && ytData.videos.length > 0) {
                  return { ...ch, videos: ytData.videos };
                }
              }
            } catch (_) {}
            return { ...ch, videos: [] };
          })
        );
        layout = { ...layout, chapters: chaptersWithVideos };
      } else {
        try {
          const ytRes = await fetch("/api/youtube", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ topic: courseTopic }),
          });
          if (ytRes.ok) {
            const ytData = await ytRes.json();
            if (Array.isArray(ytData.videos) && ytData.videos.length > 0) {
              layout = { ...layout, videos: ytData.videos };
            }
          }
        } catch (_) {}
      }
      setCourseLayout(layout);
      if (token && user) {
        try {
          const courseId = `course-${Date.now()}`;
          await fetch("/api/courses", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              courseId,
              name: layout.courseName || layout["Course Name"] || userCourseInput?.topic || "Course",
              category: userCourseInput?.category === "Other" ? (userCourseInput?.customCategory?.trim() || "General") : userCourseInput?.category,
              level: userCourseInput?.level,
              courseOutput: layout,
              userName: user.name,
            }),
          });
        } catch (_) {}
      }
    } catch (err) {
      console.error("Failed to generate course:", err);
    } finally {
      setLoading(false);
    }
  };

  const generatePdf = (action) => {
    if (!courseLayout) return;
    generateCoursePdf(courseLayout, action, "course.pdf");
  };

  return (
    <div className="pb-12">
      <div className="flex flex-col items-center justify-center pt-8">
        <h2 className="animate-fade-in-up text-3xl font-semibold text-[var(--primary)] [animation-fill-mode:both] sm:text-4xl">
          Create Course
        </h2>
        <div className="mt-8 flex items-center">
          {StepperOptions.map((items, index) => (
            <div key={items.id} className="flex items-center">
              <div className="flex flex-col items-center w-[50px] md:w-[100px]">
                <div
                  className={`rounded-full p-3 text-white transition-colors ${
                    activeIndex >= index ? "bg-[var(--primary)]" : "bg-[var(--muted)]"
                  }`}
                >
                  {items.icons}
                </div>
                <h2 className="hidden md:block md:text-sm text-[var(--foreground)]">{items.name}</h2>
              </div>
              {index !== StepperOptions.length - 1 && (
                <div
                  className={`h-1 w-[50px] rounded-full md:w-[100px] lg:w-[170px] ${
                    activeIndex - 1 >= index ? "bg-[var(--primary)]" : "bg-[var(--muted)]"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 px-6 md:px-12 lg:px-24">
        {activeIndex === 0 ? <SelectCategory /> : activeIndex === 1 ? <TopicDescription /> : <SelectOption />}

        <div className="mt-10 flex justify-between">
          <Button
            variant="outline"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex(activeIndex - 1)}
            className="border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--primary)]/10 hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            Previous
          </Button>
          {activeIndex < 2 && (
            <Button disabled={checkStatus()} onClick={() => setActiveIndex(activeIndex + 1)} className="transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              Next
            </Button>
          )}
          {activeIndex === 2 && (
            <Button
              onClick={() => GenerateCourseLayout()}
              className="transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
            >
              Generate Course Layout
            </Button>
          )}
        </div>

        {courseLayout && (
          <div className="mt-6 flex justify-end gap-4">
            <Button
              variant="outline"
              onClick={() => generatePdf("preview")}
              className="border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]"
            >
              Preview PDF
            </Button>
            <Button onClick={() => generatePdf("download")} className="transition-all hover:scale-[1.02]">
              Download PDF
            </Button>
          </div>
        )}
      </div>

      <LoadingDialog loading={loading} />
    </div>
  );
}

export default CreateCourse;
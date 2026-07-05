import { NextResponse } from "next/server";
import { fetchYoutubeVideosByTopic } from "@/configs/Youtube";

export async function POST(req) {
  try {
    const { topic } = await req.json();

    if (!topic || typeof topic !== "string") {
      return NextResponse.json(
        { message: "Topic is required" },
        { status: 400 }
      );
    }

    const videos = await fetchYoutubeVideosByTopic(topic);

    return NextResponse.json(
      {
        videos,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("YouTube fetch error", error);
    return NextResponse.json(
      { message: "Failed to fetch YouTube videos" },
      { status: 500 }
    );
  }
}
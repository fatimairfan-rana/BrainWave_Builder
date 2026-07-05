import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/configs/db";
import { Course } from "@/configs/schema";

const JWT_SECRET = process.env.JWT_SECRET;

function getEmailFromToken(req) {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token || !JWT_SECRET) return null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded.email;
  } catch {
    return null;
  }
}

export async function GET(req) {
  try {
    const email = getEmailFromToken(req);
    if (!email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    await connectDB();
    const courses = await Course.find({ createdBy: email }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ courses: courses.map((c) => ({ ...c, id: c._id.toString() })) });
  } catch (err) {
    console.error("courses GET", err);
    return NextResponse.json({ message: "Failed to fetch courses" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const email = getEmailFromToken(req);
    if (!email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    const body = await req.json();
    const { courseId, name, category, level, courseOutput, userName } = body;
    if (!courseId || !courseOutput) {
      return NextResponse.json({ message: "courseId and courseOutput required" }, { status: 400 });
    }
    await connectDB();
    await Course.create({
      courseId,
      name: name || "Untitled Course",
      category: category || "",
      level: level || "",
      courseOutput,
      createdBy: email,
      userName: userName || "",
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("courses POST", err);
    return NextResponse.json({ message: "Failed to save course" }, { status: 500 });
  }
}
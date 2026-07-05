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

export async function DELETE(req, { params }) {
  try {
    const email = getEmailFromToken(req);
    if (!email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    const courseId = params?.courseId;
    if (!courseId) return NextResponse.json({ message: "courseId required" }, { status: 400 });
    await connectDB();
    const course = await Course.findOne({ courseId, createdBy: email });
    if (!course) return NextResponse.json({ message: "Course not found" }, { status: 404 });
    await Course.deleteOne({ courseId, createdBy: email });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("courses DELETE", err);
    return NextResponse.json({ message: "Failed to delete course" }, { status: 500 });
  }
}
import mongoose, { Schema, models, model } from "mongoose";

const CourseSchema = new Schema(
  {
    courseId: { type: String, required: true },
    name: String,
    category: String,
    level: String,
    includeVideo: { type: String, default: "Yes" },
    courseOutput: Object,
    createdBy: String,
    userName: String,
    userProfileImage: String,
    courseBanner: { type: String, default: "/placeholder.png" },
    publish: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Course =
  models.Course || model("Course", CourseSchema);

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const User =
  models.User || model("User", UserSchema);
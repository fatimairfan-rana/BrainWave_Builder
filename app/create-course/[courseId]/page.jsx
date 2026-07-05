"use client"
import React from 'react'
import CourseBasicInfo from './_components/CourseBasicInfo';
import CourseDetails from './_components/CourseDetails';
import ChapterList from './_components/ChapterList';

function CourseLayout() {
  // NOTE: This page still needs data-loading logic wired to your database.
  const course = null;

  return (
    <div className='mt-10 px-7 md:px-20 lg:px-44'>
      <h2 className='font-bold text-center text-2xl'>Course Layout</h2>

      {/* Basic Info */}
      <CourseBasicInfo course={course} refreshData={() => {}} />

      {/* Course Detail */}
      <CourseDetails course={course} />

      {/* List of Lesson */}
      <ChapterList course={course} refreshData={() => {}} />
    </div>
  )
}

export default CourseLayout
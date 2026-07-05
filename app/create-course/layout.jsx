"use client";

import React, { useState } from "react";
import CreateCourseHeader from "./_components/CreateCourseHeader";
import { UserInputContext } from "../_context/UserInputContext";

function CreateCourseLayout({ children }) {
  const [userCourseInput, setUserCourseInput] = useState([]);

  return (
    <UserInputContext.Provider value={{ userCourseInput, setUserCourseInput }}>
      <div className="min-h-screen bg-[var(--background)]">
        <CreateCourseHeader />
        {children}
      </div>
    </UserInputContext.Provider>
  );
}

export default CreateCourseLayout
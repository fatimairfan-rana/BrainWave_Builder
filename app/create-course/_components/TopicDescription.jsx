import { UserInputContext } from '@/app/_context/UserInputContext';
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import React, { useContext } from 'react'

function TopicDescription() {
  const {userCourseInput,setUserCourseInput}=useContext(UserInputContext);
  const  handleInputChange=(fieldName,value)=>{
setUserCourseInput(prev=>({
  ...prev,
  [fieldName]:value
}))
}
  return (
    <div>
      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
          Write the Topic for which you want to generate a course (e.g., Python Course, Yoga, etc.):
        </label>
        <Input
          placeholder="Topic"
          className="h-14 text-xl border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
          defaultValue={userCourseInput?.topic}
          onChange={(e) => handleInputChange("topic", e.target.value)}
        />
      </div>
      <div className="mt-6">
        <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
          Tell us more about your course, what you want to include (Optional).
        </label>
        <Textarea
          placeholder="About your course"
          className="h-24 text-xl border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
          defaultValue={userCourseInput?.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
        />
      </div>
    </div>
  )
}

export default TopicDescription
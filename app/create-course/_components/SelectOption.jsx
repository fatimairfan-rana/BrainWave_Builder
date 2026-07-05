import React, { useContext } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Input } from '@/components/ui/input'
import { UserInputContext } from '@/app/_context/UserInputContext';

function SelectOption() {
     const {userCourseInput,setUserCourseInput}=useContext(UserInputContext);

      const  handleInputChange=(fieldName,value)=>{
    setUserCourseInput(prev=>({
      ...prev,
      [fieldName]:value
    }))
    }

    return (
        <div>
            <div className='grid grid-cols-2 gap-10'>
                <div>
                    <label className='mb-2 block text-sm text-[var(--foreground)]'>🎓 Difficulty Level</label>
                    <Select onValueChange={(value)=>handleInputChange('level',value)}
                        defaultValue={userCourseInput?.level}>
                        <SelectTrigger className="h-14 text-lg border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="Beginner">Beginner</SelectItem>
                            <SelectItem value="Intermediate">Intermediate</SelectItem>
                            <SelectItem value="Advance">Advance</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <label className='mb-2 block text-sm text-[var(--foreground)]'>⏳ Course Duration</label>
                    <Select onValueChange={(value)=>handleInputChange('duration',value)}
                        defaultValue={userCourseInput?.duration}>
                        <SelectTrigger className="h-14 text-lg border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="1 Hour">1 Hour</SelectItem>
                            <SelectItem value="2 Hours">2 Hours</SelectItem>
                            <SelectItem value="More than 3 Hours">More than 3 Hours</SelectItem>
                            <SelectItem value="1 Week">1 Week</SelectItem>
                            <SelectItem value="1 Month">1 Month</SelectItem>
                            <SelectItem value="3 Months">3 Months</SelectItem>
                            <SelectItem value="1 Year">1 Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <label className='mb-2 block text-sm text-[var(--foreground)]'>🎥 Add Video</label>
                    <Select onValueChange={(value)=>handleInputChange('displayVideo',value)}
                        defaultValue={userCourseInput?.displayVideo}>
                        <SelectTrigger className="h-14 text-lg border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="Yes">Yes</SelectItem>
                            <SelectItem value="No">NO</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                 <div>
                    <label className='mb-2 block text-sm text-[var(--foreground)]'>📄 No of Chapters</label>
                    <Input type="number" className="h-14 text-lg border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
                    defaultValue={userCourseInput?.noOfChapters}
                    onChange={(event)=>handleInputChange('noOfChapters',event.target.value)} />
                </div>


            </div>
        </div>
    )
}

export default SelectOption
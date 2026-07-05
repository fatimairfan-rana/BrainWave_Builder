import React, { useEffect } from 'react'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { HiOutlinePencilAlt } from "react-icons/hi";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import { eq } from 'drizzle-orm';

function EditChapters({course,index,refreshData}) {

const Chapters=course?.courseOutput?.course?.chapters;
const [name,setName]=useState();
const [about,setAbout]=useState();

useEffect(()=>{
setName(Chapters[index].name);
setAbout(Chapters[index].about);
},[course])

const onUpdateHandler=async()=>{
course.courseOutput.course.chapters[index].name=name;
course.courseOutput.course.chapters[index].about=about;

 const result=await db.update(CourseList).set({
        courseOutput:course?.courseOutput
    }).where(eq(CourseList?.id,course?.id))
    .returning({id:CourseList.id});

    console.log(result);
    refreshData(true)
}
  return (
  <Dialog>
  <DialogTrigger><HiOutlinePencilAlt /></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Chapter</DialogTitle>
      <DialogDescription>
       <div className='mt-3 '>
               <label>Course Title</label>
               <Input defaultValue={Chapters[index].name}
               onChange={(event)=>setName(event?.target.value)}/>
               </div>
               <div>
                   <label>Description</label>
                   <Textarea className=" h-40" 
                   defaultValue={Chapters[index].about}
                   onChange={(event)=>setAbout(event?.target.valuse)}/>
               </div>
      </DialogDescription>
    </DialogHeader>
     <DialogFooter>
        <DialogClose>
            <Button onClick={onUpdateHandler}>Update</Button>
        </DialogClose>
       </DialogFooter>
  </DialogContent>
</Dialog>
  )
    
}

export default EditChapters
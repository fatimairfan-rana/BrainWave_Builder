import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React, { useState } from 'react';
import { HiOutlinePuzzle } from "react-icons/hi";
import EditCourseBasicInfo from './EditCourseBasicInfo';
import { storage } from '@/configs/firebaseConfig';
import { ref, getDownloadURL, uploadBytes } from 'firebase/storage';
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import { eq } from 'drizzle-orm';

function CourseBasicInfo({ course, refreshData }) {
    const [selectedFile, setSelectedFile] = useState();
    /**
     * Select file and Upload to Firebase Storage 
     * @param {*} event 
     */
    const onFileSelected = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setSelectedFile(URL.createObjectURL(file));

        const fileName = Date.now() + '.jpg';
        const storageRef = ref(storage, 'ai-course/' + fileName);

        await uploadBytes(storageRef, file);
        console.log('Upload File Completed');

        const downloadUrl = await getDownloadURL(storageRef);
        console.log(downloadUrl);

        await db.update(CourseList).set({
            courseBanner: downloadUrl
        }).where(eq(CourseList.id, course?.id));

        refreshData(true);
    }

    return (
        <div className='p-10 border rounded-xl shadow-sm mt-5'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                <div>
                    <h2 className='font-bold text-3xl'>
                        {course?.courseOutput?.course?.name}
                        <EditCourseBasicInfo course={course} refreshData={() => refreshData(true)} />
                    </h2>

                    <p className='text-sm text-gray-400 mt-3'>
                        {course?.courseOutput?.course?.description}
                    </p>

                    <h2 className='font-medium mt-2 flex gap-2 items-center text-primary'>
                        <HiOutlinePuzzle />
                        {course?.category}
                    </h2>

                    <Button className="w-full mt-5">Start</Button>
                </div>

                <div>
                    <label htmlFor='upload-image'>
                        <Image
                            src={selectedFile ? selectedFile : '/placeholder.png'}
                            width={300}
                            height={300}
                            alt="Placeholder Logo"
                            className='w-full rounded-xl h-[250px] object-cover cursor-pointer'
                        />
                    </label>
                    <input
                        type='file'
                        id="upload-image"
                        className='opacity-0'
                        onChange={onFileSelected}
                    />
                </div>
            </div>
        </div>
    )
}

export default CourseBasicInfo;
"use client"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react'
import { useAuth } from '@/app/_context/AuthContext';

function AddCourse() {
  const { user } = useAuth();
  return (
    <div className='flex items-center justify-between'>
      <div>
        <h2 className='text-3xl'>Hello,
          <span className='font-bold'> {user?.name}</span>
          <p className='text-xs text-gray-500'>Created a new Course with AI, Share with friends and earn from it</p>
        </h2>
      </div>
      <Link href={'/create-course'}>
        <Button>+ Create AI Course </Button>
      </Link>
    </div>
  )
}

export default AddCourse
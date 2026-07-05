"use client";
import Image from 'next/image'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'
import { Progress } from "@/components/ui/progress";
import { HiOutlineHome, HiOutlineSquare3Stack3D, HiOutlineShieldCheck } from "react-icons/hi2";

function Sidebar() {
  const Menu = [
    { id: 1, name: "Home", icons: <HiOutlineHome />, path: "/dashboard" },
    { id: 2, name: "Explore", icons: <HiOutlineSquare3Stack3D />, path: "/dashboard/explore" },
    { id: 3, name: "Upgrade", icons: <HiOutlineShieldCheck />, path: "/dashboard/upgrade" },
  ];

  const path = usePathname();

  return (
    <div className='fixed h-full md:w-64 p-5 shadow-md flex flex-col justify-between'>
      <div>
        <Image src='/logo.svg' width={160} height={100} alt='Logo'/>
        <hr className='my-5'/>

        <ul>
          {Menu.map((item) => (
            <li key={item.id}>
              <Link href={item.path} className={`flex items-center gap-2 text-gray-600 p-3 cursor-pointer hover:bg-gray-100 hover:text-black rounded-lg mb-2 ${item.path === path ? 'bg-gray-100 text-black' : ''}`}>
                <div className='text-2xl'>{item.icons}</div>
                <h2>{item.name}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-[80%]">
        <Progress value={33}/>
        <h2 className="text-sm my-2">0 Out of 5 Course created</h2>
        <h2 className="text-xs text-gray-500">Upgrade your Plan for Unlimited course generate</h2>
      </div>
    </div>
  );
}

export default Sidebar;

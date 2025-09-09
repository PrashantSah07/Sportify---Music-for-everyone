'use client'
import Link from 'next/link';
import React from 'react'
import { usePathname } from 'next/navigation';
import Sportify from '@/assets/sportify.svg'
import LibraryIcon from '@/assets/library-icon.svg'
import HomeIcon from '@/assets/home-icon.svg'
import { LuSearch } from "react-icons/lu";
import { FiPlus } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

const BottomHeader = () => {
    const pathName = usePathname();
    return (
        <div className='flex items-center justify-between md:hidden fixed bottom-0 left-0  bg-black/80 z-10 sportifyLight text-[12px] w-full'>
            <Link href='/' className={`${pathName !== '/' && 'opacity-65'} px-2 py-1 rounded-lg duration-200 flex flex-col items-center`}>
                <HomeIcon className="w-6 h-6" />
                <span>Home</span>
            </Link>
            <Link href='/search' className={`${pathName !== '/search' && 'opacity-65'} px-2 py-1.5 rounded-lg duration-200  flex flex-col items-center`}>
                <LuSearch className='' size={24} />
                <span>Search</span>
            </Link>
            <Link href='/library' className={`${pathName !== '/library' && 'opacity-65'} px-2 py-1.5 rounded-lg duration-200 flex flex-col items-center`}>
                <LibraryIcon className="w-6 h-6" />
                <span className='text-center'>Your Library</span>
            </Link>
            <Link href='/collection/tracks' className={`px-2 py-1.5 rounded-lg duration-200 flex flex-col items-center`}> <span className={`${pathName !== '/collection/tracks' && 'opacity-65'}`}><Sportify className="text-white h-6 w-6" /></span>
                <span className={`${pathName !== '/collection/tracks' && 'opacity-65'}`}>Premium</span>
            </Link>
            <Link href='/playlist' className={`px-2 py-1.5 rounded-lg  duration-200 flex flex-col items-center`}> <span className={`p-[1px] text-black rounded-[2px] ${pathName === '/playlist' ? 'text-white' : 'text-gray-400'}`}><FiPlus size={26} /></span>
                <span className={`${pathName === '/playlist' ? 'text-white' : 'text-gray-400'}`}>Create</span>
            </Link>
        </div>
    )
}

export default BottomHeader;

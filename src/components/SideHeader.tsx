import React, { useState } from 'react'
import { LuSearch } from "react-icons/lu";
import { FiPlus } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { VscGlobe } from "react-icons/vsc";

import LibraryIcon from '@/assets/library-icon.svg'
import HomeIcon from '@/assets/home-icon.svg'
import Sportify from '@/assets/sportify.svg'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type SideHeaderProps = {
    toggle: boolean;
};


const SideHeader: React.FC<SideHeaderProps> = ({ toggle }) => {
    const [pathName, setPathName] = useState(usePathname());

    return (
        <div className={`sportifyMedium hidden md:flex flex-col justify-between  pt-5 pb-30 h-[100vh] rounded-sm fixed  top-2 left-1 z-10 bg-[#121212] text-white w-full ${toggle ? 'max-w-[250px] px-3' : 'max-w-[60px] items-center'} transition-width duration-200 ease-in-out`}>
            <div className={`flex flex-col gap-1 ${toggle ? 'items-start' : 'items-center'}`}>
                <button className='flex items-center gap-2 mb-4'>
                    <Sportify className="text-green-500 h-10 w-10" />
                    {toggle && <span className='text-[22px]'>Sportify<sup className='text-[10px] pl-[1px]'>®</sup></span>}
                </button>
                <Link href='/' className={`${pathName !== '/' && 'opacity-65'} px-2 py-2 rounded-lg hover:bg-[#1f1f1f] duration-200 ${toggle && 'w-full'} flex items-center gap-4`}> <HomeIcon className="w-6 h-6" />
                    {toggle && <span>Home</span>}
                </Link>
                <Link href='/search' className={`${pathName !== '/search' && 'opacity-65'} px-2 py-2 rounded-lg hover:bg-[#1f1f1f] duration-200 ${toggle && 'w-full'} flex items-center gap-4`}>  <LuSearch className='' size={24} />
                    {toggle && <span>Search</span>}
                </Link>
                <Link href='/library' className={`${pathName !== '/library' && 'opacity-65'} px-2 py-2 rounded-lg hover:bg-[#1f1f1f] duration-200 ${toggle && 'w-full'} flex items-center gap-4`}> <LibraryIcon className="w-6 h-6" />
                    {toggle && <span>Library</span>}
                </Link>
                <Link href='/playlist' className={`mt-5 px-2 py-2 rounded-lg hover:bg-[#1f1f1f] duration-200 ${toggle && 'w-full'} flex items-center gap-4`}> <span className={`p-[4px] text-black rounded-[2px] ${pathName === '/playlist' ? 'bg-white' : 'bg-gray-400'}`}><FiPlus /></span>
                    {toggle && <span className={`${pathName === '/playlist' ? 'text-white' : 'text-gray-400'}`}>Create Playlist</span>}
                </Link>
                <Link href='/collection/tracks' className={`px-2 py-2 rounded-lg hover:bg-[#1f1f1f] duration-200 ${toggle && 'w-full'} flex items-center gap-4`}> <span className={`rounded-[2px] p-[6px] bg-[linear-gradient(165deg,_rgba(69,10,245,1)_0%,_rgba(196,239,217,1)_100%)] ${pathName !== '/collection/tracks' && 'opacity-65'}`}><FaHeart size={13} /></span>
                    {toggle && <span className={`${pathName !== '/collection/tracks' && 'opacity-65'}`}>Liked Song</span>}
                </Link>
            </div>
            <button className={`flex justify-center items-center gap-1 w-fit rof ${toggle && 'border border-[#767373ac] px-[12px] py-[4px] rounded-full'}`}>
                <VscGlobe size={24} />
                {toggle && <span>English</span>}
            </button>
        </div>
    )
}

export default SideHeader

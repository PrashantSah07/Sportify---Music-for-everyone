'use client'
import SearchBar from '@/components/SearchBar';
import SideHeader from '@/components/SideHeader'
import SongPlayBar from '@/components/SongPlayBar';
import React, { useState } from 'react'
import SearchResultSection from '@/components/SearchResultSection';
import BottomHeader from '@/components/BottomHeader';

const page = () => {
    const [toggle, setToggle] = useState(false);
    const [showCard, setShowCard] = useState(true);

    return (
        <div className=''>
            <div className='flex gap-4'>
                <SideHeader toggle={toggle} />
                <div className={`flex w-full flex-col relative gap-1 mx-auto duration-200 md:mb-2 md:mr-2 overflow-x-hidden ${toggle ? 'md:ml-65.5' : 'md:ml-18'}`}>
                    <SearchBar toggle={toggle} setToggle={setToggle} showCard={showCard} setShowCard={setShowCard} />
                    <div className='bg-[#121212] -mt-1 rounded-sm md:pb-46 pb-30 h-screen overflow-auto cursor-scroll'>
                        <SearchResultSection showCard={showCard} setShowCard={setShowCard} />
                    </div>
                </div>
            </div>
            <SongPlayBar img='' name='' songName='' />
            <BottomHeader />
        </div>
    )
}

export default page;

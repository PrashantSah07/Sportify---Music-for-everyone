'use client'
import BottomHeader from '@/components/BottomHeader';
import CardCollection from '@/components/CardCollection';
import SideHeader from '@/components/SideHeader'
import SideHeaderToggle from '@/components/SideHeaderToggle';
import SongPlayBar from '@/components/SongPlayBar';
import React, { useState } from 'react'

const Page = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div className=''>
      <div className='flex gap-4'>
        <SideHeader toggle={toggle} />
        <div className={`flex w-full flex-col relative gap-1 mx-auto duration-200 md:mb-2 md:mr-2 overflow-x-hidden ${toggle ? 'md:ml-65.5' : 'md:ml-18'}`}>
          <SideHeaderToggle show={true} toggle={toggle} setToggle={setToggle} />
          <div className='bg-[#121212] flex flex-col gap-10 py-4 sm:px-6 px-3 pt-4 rounded-sm md:mt-16 md:pb-46 pb-35 h-screen overflow-auto cursor-scroll scrollbar-hide'>
            <CardCollection heading={'Bollywood Hits'} api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=Bollywood hits&app_name=MyApp'} />
            <CardCollection heading={'EDM Party'} api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=EDM party&app_name=MyApp'} />
            <CardCollection heading={'Hip Hop Beats'} api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=Hip hop beats&app_name=MyApp'} />
            <CardCollection heading={'Lo-Fi Dreams'} api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=Lofi&app_name=MyApp'} />
            <CardCollection heading={'Jazz & Blues'} api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=Jazz blues&app_name=MyApp'} />
          </div>
        </div>
      </div>
      <SongPlayBar />
      <BottomHeader />
    </div>
  )
}

export default Page;

'use client'
import ArtistCollection from '@/components/ArtistCollection';
import BottomHeader from '@/components/BottomHeader';
import CardCollection from '@/components/CardCollection';
import SideHeader from '@/components/SideHeader'
import SideHeaderToggle from '@/components/SideHeaderToggle';
import SongPlayBar from '@/components/SongPlayBar';
import React, { useState } from 'react'

const page = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div className=''>
      <div className='flex gap-4'>
        <SideHeader toggle={toggle} />
        <div className={`flex w-full flex-col relative gap-1 mx-auto duration-200 md:mb-2 md:mr-2 overflow-x-hidden ${toggle ? 'md:ml-65.5' : 'md:ml-18'}`}>
          <SideHeaderToggle show={true} toggle={toggle} setToggle={setToggle} />
          <div className='bg-[#121212] flex flex-col gap-10 py-4 px-6 pt-4 rounded-sm md:mt-16 md:pb-46 pb-35 h-screen overflow-auto cursor-scroll'>
            <CardCollection heading={'Trending Songs'} api={'https://discoveryprovider.audius.co/v1/tracks/trending?time=week'} />
            {/* <ArtistCollection heading={'Popular artist'} api={'https://discoveryprovider.audius.co/v1/users/search?query=arijit'} /> */}
            <CardCollection heading={'Trending Songs This Month'} api={'https://discoveryprovider.audius.co/v1/tracks/trending?time=month'} />
            <CardCollection heading={'Trending Songs'} api={'https://discoveryprovider.audius.co/v1/tracks/search?query=mai kaha kharab hoon mai toh lajawaab hoon&app_name=prashant'} />
          </div>
        </div>
      </div>
      <SongPlayBar img='' name='' songName='' />
      <BottomHeader />
    </div>
  )
}

export default page;

'use client'
import SideHeader from '@/components/SideHeader';
import SideHeaderToggle from '@/components/SideHeaderToggle';
import SongPlayBar from '@/components/SongPlayBar';
import useFetch from '@/hooks/useFetch';
import { addAudio } from '@/redux/slices/audioSlice';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { FaPlay } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { FaArrowDownLong } from "react-icons/fa6";
import Loading4 from '@/components/Loading4';
import CardCollection from '@/components/CardCollection';
import Error from '@/components/Error';
import BottomHeader from '@/components/BottomHeader';

const Page = () => {
    const { playlistID } = useParams();
    const { data, error, loading } = useFetch(`https://discoveryprovider.audius.co/v1/tracks/${playlistID}`);
    const [toggle, setToggle] = useState(false);
    const [isSticky, setIsSticky] = useState(false)

    useEffect(() => {
        document.title = `${data?.title} | Sportify`;
    }, [data]);

    const dispatch = useDispatch()

    const dispatchAudio = () => {
        dispatch(addAudio(data));
    }

    const formatTime = (time: number) => {
        const mins = Math.floor(time / 60)
        const secs = Math.floor(time % 60)
        return `${mins} min ${secs.toString().padStart(2, '0')} sec`
    }

    const handleScroll = (e: any) => {
        console.log(e.currentTarget.scrollTop);
        if (e.currentTarget.scrollTop > 300) {
            setIsSticky(true);
        } else {
            setIsSticky(false);
        }
    }


    return (
        <div className=''>
            <div className='flex gap-4'>
                <SideHeader toggle={toggle} />
                <div className={`flex w-full flex-col relative gap-1 mx-auto duration-200 md:mb-2 md:mr-2 overflow-x-hidden ${toggle ? 'md:ml-65.5' : 'md:ml-18'}`}>
                    <SideHeaderToggle show={true} toggle={toggle} setToggle={setToggle} />
                    <div className='bg-gradient-to-b from-[#4A3690] to-[#121212] flex flex-col gap-5 rounded-sm md:mt-16 md:pb-46 pb-40 h-screen overflow-auto cursor-scroll scrollbar-hide' onScroll={handleScroll}>

                        {error ? (
                            <Error />
                        ) : (
                            <>
                                {loading ? (
                                    <Loading4 />
                                ) : (
                                    <div className='relative'>
                                        <div className={`flex sm:flex-row flex-col sm:items-end gap-5 bg-gradient-to-b from-[#4A3690] to-[#4A3690] sm:p-6 p-4 rounded-sm`}>
                                            <img className='rounded-sm sm:max-w-[250px] sm:h-full h-[250px] object-cover' src={data?.artwork?.["1000x1000"]} alt="" />
                                            <div className='flex flex-col gap-4'>
                                                <h1 className='text-6xl line-clamp-1 sportifyExtrabold'>{data?.title}</h1>
                                                <div className='flex items-center gap-2'>
                                                    <img className='max-w-[25px] rounded-full' src={data?.user?.profile_picture["1000x1000"]} alt="" />
                                                    <span className='sportifyBold line-clamp-1'>{data?.user?.name}</span>
                                                    <li className='line-clamp-1 sportifyMedium list-inside text-gray-300 text-sm'>{formatTime(data?.duration)}</li>
                                                </div>
                                            </div>
                                        </div>
                                        <div className={`sm:px-6 px-3 flex items-center gap-4 sm:py-4 py-3 sticky top-0 z-10 ${isSticky ? 'bg-[#4a3690]' : 'bg-gradient-to-b from-[#2b254c] to-[#2b254ca4]'} `}>
                                            <button className='flex justify-center items-center bottom-2 right-2 h-[47px] w-[47px] bg-green-500 rounded-full'
                                                onClick={() => dispatchAudio()}><FaPlay size={15} color='black' />
                                            </button>
                                            <div className='p-[2px] rounded-lg border-3 border-gray-400'>
                                                <img className='w-[30px] h-[40px] object-cover rounded-sm' src={data?.artwork?.["1000x1000"]} alt="" />
                                            </div>
                                            <button className='h-[25px] duration-200 hover:scale-[1.05] group hover:border-white w-[25px] border-3 border-gray-400 rounded-full flex justify-center items-center'><span className='mb-[5px] text-[20px] font-bold text-gray-400 group-hover:text-white'>+</span></button>
                                            <button className='h-[25px] duration-200 hover:scale-[1.05] w-[25px] border-3 hover:border-white border-gray-400 rounded-full py-1 group flex justify-center items-center group'><FaArrowDownLong className='group-hover:text-white text-[#959dac]' size={12} /></button>
                                            <button className='flex items-center gap-[6px] group py-1 duration-200 hover:scale-[1.05]'>
                                                <span className='h-[4px] w-[4px] rounded-full bg-gray-400 group-hover:bg-white'></span>
                                                <span className='h-[4px] w-[4px] rounded-full bg-gray-400 group-hover:bg-white'></span>
                                                <span className='h-[4px] w-[4px] rounded-full bg-gray-400 group-hover:bg-white'></span>
                                            </button>
                                        </div>
                                        <div className='sm:p-6 p-3'>
                                            <CardCollection heading='City Nights' api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=city nights&app_name=MyApp'} />
                                            <CardCollection heading='Space Odyssey' api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=space odyssey&app_name=MyApp'} />
                                            <CardCollection heading='Classical' api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=classical&app_name=MyApp'} />
                                            <CardCollection heading='Electronic' api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=electronic&app_name=MyApp'} />
                                            <CardCollection heading='90s Classics' api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=90s classics&app_name=MyApp'} />
                                            <CardCollection heading='LoFi Chill' api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=Lofi chill&app_name=MyApp'} />
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                    </div>
                </div>
            </div>
            <SongPlayBar />
            <BottomHeader />
        </div>
    )
}

export default Page

import React, { useEffect, useRef, useState } from 'react'
import { FaPlay, FaPause } from "react-icons/fa6";
import Frame from '@/assets/Frame.svg'
import Frame2 from '@/assets/Frame2.svg'
import Frame3 from '@/assets/Frame3.svg'
import Frame4 from '@/assets/Frame4.svg'
import Frame5 from '@/assets/Frame5.svg'
import Resize from '@/assets/resize.svg'
import Frame8 from '@/assets/Frame8.svg'
import Frame9 from '@/assets/Frame9.svg'
import Vector2 from '@/assets/Vector2.svg'
import { useSelector } from 'react-redux'
import { Slider } from "@/components/ui/slider"
import { IoIosArrowDown } from "react-icons/io";
import Link from 'next/link';
import { color, motion } from 'framer-motion'

type SongPlayBarProp = {
    img: string,
    songName: string,
    name: string
}

const SongPlayBar: React.FC<SongPlayBarProp> = ({ img, songName, name }) => {
    const trackId = useSelector((state: any) => state.audio.data?.id);
    const imageURL = useSelector((state: any) => state.audio.data?.artwork?.["1000x1000"]);
    const songNames = useSelector((state: any) => state.audio.data?.title);
    const names: any = useSelector((state: any) => state.audio.data?.user?.name);
    const songDuration = useSelector((state: any) => state.audio.data.duration);


    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [phoneView, setPhoneView] = useState(false)

    useEffect(() => {
        if (!audioRef.current || !trackId) return
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
        setCurrentTime(0);
    }, [trackId])

    const formatTime = (time: number) => {
        const mins = Math.floor(time / 60)
        const secs = Math.floor(time % 60)
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    const togglePlay = () => {
        if (!audioRef.current) return
        if (isPlaying) audioRef.current.pause()
        else audioRef.current.play()
        setIsPlaying(!isPlaying)
    }

    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return
        const timeUpdate = () => setCurrentTime(audio.currentTime)
        audio.addEventListener('timeupdate', timeUpdate)
        return () => audio.removeEventListener('timeupdate', timeUpdate)
    }, [])

    const handleSliderChange = (value: number[]) => {
        if (!audioRef.current) return
        audioRef.current.currentTime = value[0]
        setCurrentTime(value[0])
    }

    const handleVolumeChange = (value: number[]) => {
        if (!audioRef.current) return
        const vol = value[0] / 100
        audioRef.current.volume = vol
        setVolume(vol)
    }

    const toggleMute = () => {
        if (!audioRef.current) return;
        audioRef.current.muted = !audioRef.current.muted;
        console.log(audioRef.current.muted)
        setIsMuted(audioRef.current.muted);
    };

    const handleSkipBackward = () => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = Math.max(audioRef.current.currentTime - 15, 0)
        setCurrentTime(audioRef.current.currentTime);
    }

    const handleSkipForward = () => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = Math.min(audioRef.current.currentTime + 15, songDuration)
        setCurrentTime(audioRef.current.currentTime);
    }

    // useEffect(() => {
    //     const handleSpace = (e: KeyboardEvent) => {
    //         if (e.code === 'Space') {
    //             e.preventDefault();
    //             togglePlay();
    //         }
    //     };
    //     document.addEventListener('keydown', handleSpace);
    //     return () => document.removeEventListener('keydown', handleSpace);
    // }, [isPlaying]);

    const [randomColor, setRandomColor] = useState<string>("from-[#121212]");

    const colors = [
        "from-red-700", "from-red-800", "from-red-900",
        "from-green-700", "from-green-800", "from-green-900",
        "from-blue-700", "from-blue-800", "from-blue-900",
        "from-pink-700", "from-pink-800", "from-pink-900",
        "from-purple-700", "from-purple-800", "from-purple-900",
        "from-yellow-700", "from-yellow-800", "from-yellow-900",
        "from-orange-700", "from-orange-800", "from-orange-900",
        "from-gray-700", "from-gray-800", "from-gray-900",
        "from-slate-700", "from-slate-800", "from-slate-900",
        "from-teal-700", "from-teal-800", "from-teal-900",
        "from-indigo-700", "from-indigo-800", "from-indigo-900",
    ];


    useEffect(() => {
        const picked = colors[Math.floor(Math.random() * colors.length)];
        setRandomColor(picked);
    }, [trackId]);

    return (
        <>
            <div className='fixed hidden lg:flex justify-between items-center bottom-0 z-10 bg-[#000000] px-3 py-4 max-w-[100vw] w-full'>
                <audio
                    ref={audioRef}
                    src={`https://discoveryprovider.audius.co/v1/tracks/${trackId}/stream?app_name=prashnat`}
                    controls
                    loop
                    autoPlay
                    hidden
                />
                <div className='hidden lg:flex items-center gap-4 max-w-[300px] w-full'>
                    <img className='rounded-sm w-[52px] h-[52px] object-cover' src={imageURL || '/fallback-image.jpg'} alt="" />
                    <div className='flex flex-col w-full'>
                        <span className="text-[14px] sportifyMedium line-clamp-1 w-full">
                            {songNames ? (
                                <Link href={`/playlist/${trackId}`}><span className='hover:underline w-full'>{songNames}</span></Link>
                            ) : (
                                "Unknown Title"
                            )}
                        </span>

                        <span className='text-[12px] sportifyThin'>{names || 'N/A'}</span>
                    </div>
                    <button className='h-[15px] w-[15px] m-auto border rounded-full flex justify-center items-center'><span className='mb-[3px] text-[13px]'>+</span></button>
                </div>
                <div className='hidden lg:flex flex-col justify-center items-center gap-3'>
                    <div className="relative h-[30px] w-[120px] flex items-center gap-5">
                        <button onClick={handleSkipBackward}><Frame8 /></button>
                        <button><Frame /></button>
                        <button onClick={togglePlay} className='bg-white p-2 rounded-full'>{isPlaying ? <FaPause color='black' /> : <FaPlay color='black' />}</button>
                        <button><Frame2 /></button>
                        <button onClick={handleSkipForward}><Frame9 /></button>
                    </div>
                    <div className='flex items-center gap-2 text-[11px] sportifyLight xl:w-[580px] lg:w-[450px] w-[400px]'>
                        <span>{formatTime(currentTime)}</span>
                        {/* <AutoLayoutHorizontal /> */}
                        <Slider value={[currentTime]} max={songDuration} step={1} onValueChange={handleSliderChange} />
                        <span>{songDuration ? formatTime(songDuration) : '0:00'}</span>
                    </div>
                </div>
                <div className='flex items-center gap-4'>
                    <button className='hidden xl:flex'><Vector2 /></button>
                    <button className='hidden xl:flex'><Frame3 /></button>
                    <button className='hidden lg:flex'><Frame4 /></button>
                    <button onClick={toggleMute} className='hidden lg:flex'>
                        {isMuted ? <svg
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#b2b2b2"   // <-- yahan color change karein
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06"></path>
                            <path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.64 3.64 0 0 0-1.33 4.967 3.64 3.64 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.7 4.7 0 0 1-1.5-.694v1.3L2.817 9.852a2.14 2.14 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694z"></path>
                        </svg> : <Frame5 />}
                    </button>
                    <button className='hidden lg:flex w-[100px]'><Slider value={[volume * 100]} max={100} step={1} onValueChange={handleVolumeChange}
                    /></button>
                    <button className='hidden lg:flex'><Resize /></button>
                </div>
            </div>

            <div className={`fixed lg:hidden flex justify-between items-center md:bottom-0 bottom-14 z-10 bg-gradient-to-r ${randomColor} to-gray-900  px-3 py-2 max-w-[100vw] w-full`} onClick={() => setPhoneView(true)}>
                <div className='flex items-center sm:gap-4 gap-2 max-w-[300px] w-full pr-2'>
                    <img className='rounded-sm w-[52px] h-[52px] object-cover' src={imageURL || '/fallback-image.jpg'} alt="" />
                    <div className='flex flex-col w-full' onClick={(e) => e.stopPropagation()}>
                        <span className="text-[14px] sportifyMedium line-clamp-1 w-full">
                            {songNames ? (
                                <Link href={`/playlist/${trackId}`}><span className='hover:underline w-full'>{songNames}</span></Link>
                            ) : (
                                "Unknown Title"
                            )}
                        </span>

                        <span className='text-[12px] sportifyThin'>{names || 'N/A'}</span>
                    </div>
                </div>
                <div className='flex items-center gap-4' onClick={(e) => e.stopPropagation()}>
                    <button className=''><Frame4 /></button>
                    <button onClick={toggleMute}>
                        {isMuted ? <svg
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#b2b2b2"
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06"></path>
                            <path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.64 3.64 0 0 0-1.33 4.967 3.64 3.64 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.7 4.7 0 0 1-1.5-.694v1.3L2.817 9.852a2.14 2.14 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694z"></path>
                        </svg> : <Frame5 />}
                    </button>
                    <button onClick={togglePlay} className=''>{isPlaying ? <FaPause size={18} /> : <FaPlay size={18} />}</button>
                </div>
            </div>

            {phoneView && <motion.div className={`bg-gradient-to-b ${randomColor} to-gray-900 lg:hidden flex flex-col gap-4 items-center justify-center h-[100vh] w-full sm:px-10 px-5 fixed top-0 left-0 z-20`}
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 100 }}
                transition={{ duration: 0.1 }}>
                <button className='absolute top-8 left-6' onClick={() => setPhoneView(false)}><IoIosArrowDown size={24} /></button>
                <img className='rounded-sm w-[100%] h-[300px] object-cover' src={imageURL || '/fallback-image.jpg'} alt="" />
                <div className='flex items-center gap-5 justify-between w-full'>
                    <div>
                        <span className="text-[18px] sportifyMedium line-clamp-1">
                            {songNames ? (
                                <Link href={`/playlist/${trackId}`}><span className='hover:underline'>{songNames}</span></Link>
                            ) : (
                                "Unknown Title"
                            )}
                        </span>
                        <span className='text-[16px] sportifyRegular text-gray-200'>{names || 'N/A'}</span>
                    </div>
                    <div>
                        <button className='h-[23px] w-[23px] m-auto border-3 rounded-full flex justify-center items-center'><span className='mb-[4px] text-[22px]'>+</span></button>
                    </div>
                </div>
                <div className='flex flex-col justify-center items-center gap-6'>
                    <div className='flex items-center gap-2 text-[11px] sportifyLight w-[90vw]'>
                        <span>{formatTime(currentTime)}</span>
                        {/* <AutoLayoutHorizontal /> */}
                        <Slider value={[currentTime]} max={songDuration} step={1} onValueChange={handleSliderChange} />
                        <span>{songDuration ? formatTime(songDuration) : '0:00'}</span>
                    </div>
                    <div className="relative h-[30px] flex items-center sm:gap-10 gap-8">
                        <button onClick={handleSkipBackward}><Frame8 /></button>
                        <button><Frame /></button>
                        <button onClick={togglePlay} className='bg-white p-4 rounded-full'>{isPlaying ? <FaPause size={22} color='black' /> : <FaPlay size={22} color='black' />}</button>
                        <button><Frame2 /></button>
                        <button onClick={handleSkipForward}><Frame9 /></button>
                    </div>
                </div>
            </motion.div>}
        </>
    )
}

export default SongPlayBar;

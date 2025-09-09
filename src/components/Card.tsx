import React, { useEffect } from 'react'
import { FaPlay } from "react-icons/fa";
import { motion, AnimatePresence } from 'framer-motion'
import { addAudio } from '@/redux/slices/audioSlice';
import { useSelector, useDispatch } from "react-redux";
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type CardProp = {
    id: string,
    playButton: any,
    setPlayButton: any,
    indexValue: number,
    image: string,
    title: string,
    name: string,
    audioData: object
};

const Card: React.FC<CardProp> = ({ id, playButton, setPlayButton, indexValue, image, title, name, audioData }) => {
    const dispatch = useDispatch();
    const router = useRouter();

    const dispatchAudio = (e: any) => {
        e.stopPropagation();
        dispatch(addAudio(audioData));
    }

    return (
        <div className="cursor-pointer lg:w-[200px] w-[180px] lg:h-[250px] md:h-[230px] duration-200 md:p-3 p-1 rounded-sm hover:bg-gradient-to-b from-[#121212] to-[#1f1f1f]" onMouseEnter={() => setPlayButton(indexValue)} onMouseLeave={() => setPlayButton(null)} onClick={() => router.push(`/playlist/${id}`)}>
            <div className='relative'>
                <img src={image} alt={title} className="w-full rounded-sm " />
                <AnimatePresence>
                    {playButton == indexValue && <motion.button className='absolute flex justify-center items-center bottom-2 right-2 h-[47px] w-[47px] bg-green-500 rounded-full'
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 10, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => dispatchAudio(e)}><FaPlay size={15} color='black' /></motion.button>}
                </AnimatePresence>
            </div>
            <p className="mt-2 font-semibold sportifyLight text-[14px] line-clamp-1">{title}</p>
            <p className="text-gray-500 sportifyBold text-[13px] line-clamp-1">{name}</p>
        </div>
    )
}

export default Card;

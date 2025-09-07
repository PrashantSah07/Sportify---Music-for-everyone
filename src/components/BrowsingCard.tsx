import Image from 'next/image'
import React from 'react'

type browsingCardProp = {
    title: string,
    src: string,
    bgColor: string,
}

const BrowsingCard: React.FC<browsingCardProp> = ({ title, src, bgColor }) => {
    return (
        <div className={`bg-[${bgColor}] w-[300px] cursor-pointer h-[170px] px-4 py-3 rounded-lg relative overflow-hidden`} style={{ backgroundColor: bgColor }}>
            <h1 className='relative z-1 sportifyMedium text-[24px]'>{title}</h1>
            <Image src={src} className='w-[130px] rotate-[25deg] translate-x-[18%] translate-y-[-2%] absolute rounded-sm bottom-0 right-0' alt='' />
        </div>
    )
}

export default BrowsingCard;

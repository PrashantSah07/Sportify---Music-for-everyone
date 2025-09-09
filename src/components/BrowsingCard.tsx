import Image from 'next/image'
import React from 'react'

type browsingCardProp = {
    title: string,
    src: string,
    bgColor: string,
}

const BrowsingCard: React.FC<browsingCardProp> = ({ title, src, bgColor }) => {
    return (
        <div className={`bg-[${bgColor}] cursor-pointer lg:min-h-[170px] sm:min-h-[120px] min-h-[100px] h-full  px-4 py-3 rounded-lg relative overflow-hidden`} style={{ backgroundColor: bgColor }}>
            <h1 className='relative z-1 sportifyMedium lg:text-[24px] text-[20px]'>{title}</h1>
            <Image src={src} className='lg:w-[130px] sm:w-[100px] w-[80px] rotate-[25deg] translate-x-[18%] translate-y-[-2%] absolute rounded-sm bottom-0 right-0' alt='' />
        </div>
    )
}

export default BrowsingCard;

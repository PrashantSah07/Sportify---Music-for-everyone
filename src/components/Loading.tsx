import React from 'react'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

type LoadingCount = {
    loadingCount: number
}

const Loading: React.FC<LoadingCount> = ({ loadingCount }) => {
    const array = new Array(loadingCount).fill(null)

    return (
        <div className="flex items-center gap-2">
            <Carousel className="">
                <CarouselContent className='gap-4'>
                    {array.map((_, index) => {
                        return (
                            <CarouselItem key={index} className={index === 0 ? "pl-4" : ""}>
                                <div className="rounded-sm w-[200px] h-[250px] bg-gradient-to-b from-[#121212] to-[#1f1f1f] animate-pulse" />
                            </CarouselItem>
                        )
                    })}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    )
}

export default Loading;

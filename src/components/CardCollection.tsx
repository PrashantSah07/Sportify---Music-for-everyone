import React, { useState } from 'react'
import Card from './Card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, } from "@/components/ui/carousel"
import useFetch from '@/hooks/useFetch';
import Loading from '@/components/Loading';
import Link from 'next/link';

type CardCollectionProp = {
    heading?: string,
    api: string,
}

const CardCollection: React.FC<CardCollectionProp> = ({ heading = '', api }) => {
    const cleanTitle = heading.toLowerCase().replaceAll(' ', '-');

    const [playButton, setPlayButton] = useState(null);

    const { data, loading, error } = useFetch(api);

    return (
        <div className="flex flex-col gap-4">
            {error ? (
                <h1 className="text-red-500 text-[22px] sportifyBold text-center">{error.message}</h1>
            ) : (
                <>
                    <div className='flex justify-between items-center'>
                        <h1 className="text-[22px] sportifyBold">{heading}</h1>
                        <Link href={`/section/${cleanTitle}`} className='sportifyMedium text-sm text-gray-400 hover:underline'>Show all</Link>
                    </div>

                    {loading ? (
                        <Loading loadingCount={20} />
                    ) : (
                        <Carousel className="">
                            <CarouselContent>
                                {data?.map((value:any, index:number) => (
                                    <CarouselItem key={index} className={index === 0 ? "pl-4" : ""}>
                                        <Card
                                            id={value.id}
                                            playButton={playButton}
                                            setPlayButton={setPlayButton}
                                            indexValue={index}
                                            image={value.artwork["1000x1000"] || value.artwork["150x150"]}
                                            title={value.title}
                                            name={value.user.name}
                                            audioData={value}
                                        />
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <span className='hidden sm:flex'><CarouselPrevious /></span>
                            <span className='hidden sm:flex'><CarouselNext /></span>
                        </Carousel>
                    )}
                </>
            )}
        </div>



    )
}

export default CardCollection;

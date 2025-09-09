'use client'
import BottomHeader from '@/components/BottomHeader';
import Card from '@/components/Card'; import Error from '@/components/error';
2
import Loading2 from '@/components/Loading2';
import SideHeader from '@/components/SideHeader';
import SideHeaderToggle from '@/components/SideHeaderToggle';
import SongPlayBar from '@/components/SongPlayBar';
import useFetch from '@/hooks/useFetch';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';


const Page = () => {
    const { randomID } = useParams();
    const { data, error, loading } = useFetch(`https://discoveryprovider.audius.co/v1/tracks/trending?time=week`);


    const cleanTitle = randomID.replaceAll('-', ' ')
    const cleanTitle1 = cleanTitle.split(' ').map((value: any) => value.charAt(0).toUpperCase() + value.substring(1)).join(' ')
    useEffect(() => {
        document.title = `Sportify - ${cleanTitle1}`;
    }, [randomID]);

    const [toggle, setToggle] = useState(false);
    const [playButton, setPlayButton] = useState(null);
    return <div className=''>
        <div className='flex gap-4'>
            <SideHeader toggle={toggle} />
            <div className={`flex w-full flex-col relative gap-1 mx-auto duration-200 mb-2 mr-2 overflow-x-hidden ${toggle ? 'ml-65.5' : 'ml-18'}`}>
                <SideHeaderToggle show={true} toggle={toggle} setToggle={setToggle} />
                <div className='bg-[#121212] flex flex-col gap-5 pt-15 px-6 rounded-sm mt-16 pb-46 h-screen overflow-auto cursor-scroll'>

                    {error ? (
                        <Error />
                    ) : (
                        <>
                            <h1 className="text-[32px] sportifyBold">{cleanTitle1}</h1>
                            {loading ? (
                                <div className={`grid ${toggle ? 'grid-cols-6' : 'grid-cols-7'} items-center flex-wrap h-fit gap-10 gap-y-5`}>
                                    <Loading2 loadingCount={20} />
                                </div>
                            ) : (
                                <div className={`grid ${toggle ? 'grid-cols-6' : 'grid-cols-7'} items-center h-fit gap-y-5`}>
                                    {data?.map((value, index) => {
                                        return <Card
                                            key={index}
                                            id={value.id}
                                            playButton={playButton}
                                            setPlayButton={setPlayButton}
                                            indexValue={index}
                                            image={value.artwork["1000x1000"] || value.artwork["150x150"]}
                                            title={value.title}
                                            name={value.user.name}
                                            audioData={value}
                                        />
                                    })}
                                </div>
                            )}
                        </>
                    )}

                </div>
            </div>
        </div>
        <SongPlayBar img='' name='' songName='' />
        <BottomHeader />
    </div>;
};

export default Page;

'use client'
import BottomHeader from '@/components/BottomHeader';
import Card from '@/components/Card';
import Error from '@/components/Error';
import Loading2 from '@/components/Loading2';
import SideHeader from '@/components/SideHeader';
import SideHeaderToggle from '@/components/SideHeaderToggle';
import SongPlayBar from '@/components/SongPlayBar';
import useFetch from '@/hooks/useFetch';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';


const Page = () => {
    const { randomID } = useParams();
    const { data, error, loading } = useFetch(`https://discoveryprovider2.audius.co/v1/tracks/search?query=${randomID}&app_name=MyApp`);


    const cleanTitle = (randomID as string).replaceAll('-', ' ')
    const cleanTitle1 = cleanTitle.split(' ').map((value: any) => value.charAt(0).toUpperCase() + value.substring(1)).join(' ')
    useEffect(() => {
        document.title = `Sportify - ${cleanTitle1}`;
    }, [randomID]);

    const [toggle, setToggle] = useState(false);
    const [playButton, setPlayButton] = useState(null);
    return <div className=''>
        <div className='flex gap-4'>
            <SideHeader toggle={toggle} />
            <div className={`flex w-full flex-col relative gap-1 mx-auto duration-200 md:mb-2 md:mr-2 overflow-x-hidden ${toggle ? 'md:ml-65.5' : 'md:ml-18'}`}>
                <SideHeaderToggle show={true} toggle={toggle} setToggle={setToggle} />
                <div className='bg-[#121212] flex flex-col gap-5 pt-15 lg:px-6 px-3 rounded-sm md:mt-16 md:pb-46 pb-40 h-screen overflow-auto cursor-scroll scrollbar-hide'>

                    {error ? (
                        <Error />
                    ) : (
                        <>
                            <h1 className="text-[32px] sportifyBold">{cleanTitle1}</h1>
                            {loading ? (
                                <div className={`md:grid ${toggle ? '2xl:grid-cols-6 xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3' : '2xl:grid-cols-7 xl:grid-cols-6 lg:grid-cols-5 md:grid-cols-4 grid-cols-3'}flex items-center flex-wrap h-fit gap-10 gap-y-5`}>
                                    <Loading2 loadingCount={20} />
                                </div>
                            ) : (
                                <div className={`md:grid ${toggle ? '2xl:grid-cols-6 xl:grid-cols-5 lg:grid-cols-4 grid-cols-3' : '2xl:grid-cols-7 xl:grid-cols-6 lg:grid-cols-5 md:grid-cols-4 grid-cols-3'} flex flex-wrap items-center h-fit gap-y-5`}>
                                    {data?.map((value:any, index:number) => {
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
        <SongPlayBar />
        <BottomHeader />
    </div>;
};

export default Page;

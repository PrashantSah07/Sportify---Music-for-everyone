import React, { useEffect, useState } from 'react'
import Card from './Card';

type ArtistCollectionProp = {
    heading: string,
    api: string,
}

const ArtistCollection: React.FC<ArtistCollectionProp> = ({ heading, api }) => {

    const [data, setData] = useState([]);
    const [playButton, setPlayButton] = useState(null);
    const fetchData = async () => {
        const a = await fetch(api);
        const b = await a.json();
        setData(b.data);
    }

    useEffect(() => {
        fetchData();
    }, [])

    return (
        <div className=' flex flex-col gap-4'>
            <h1 className='text-[22px] sportifyBold'>{heading}</h1>
            <div className='flex gap-4 overflow-auto'>
                {data?.map((value: any, index) => {
                    return <div key={index} className=''>
                        <Card id={value.id} audioData={{}} playButton={playButton} setPlayButton={setPlayButton} indexValue={index} image='  ' title={value.location} name={value.name} />
                    </div>
                })}
            </div>
        </div>
    )
}

export default ArtistCollection;

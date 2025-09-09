import React from 'react'
import Loading from './Loading';

const Loading4 = () => {
    return (
        <div className="flex flex-col gap-10">
            <div className="w-full h-[300px] bg-[#1f1f1f] animate-pulse flex items-end gap-5 p-6">
                <div className="max-h-[250px] h-full w-full max-w-[250px] bg-[#343232] animate-pulse rounded"></div>

                <div className="flex flex-col gap-4 w-full">
                    <div className="h-[40px] w-[60%] bg-[#343232] animate-pulse rounded"></div>
                    <div className="h-[20px] w-[30%] bg-[#343232] animate-pulse rounded"></div>
                </div>
            </div>

            <div className='px-6 flex flex-col gap-10'>
                <Loading loadingCount={20} />
                <Loading loadingCount={20} />
                <Loading loadingCount={20} />
            </div>
        </div>
    )
}

export default Loading4;

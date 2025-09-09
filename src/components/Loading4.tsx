import React from 'react'
import Loading from './Loading';

const Loading4 = () => {
    return (
        <div className="flex flex-col sm:gap-10 gap-5">
            <div className="w-full sm:h-[300px] h-[380px] bg-[#1f1f1f] animate-pulse flex sm:flex-row flex-col items-end gap-5 sm:p-6 p-3">
                <div className="sm:max-h-[250px] max-h-[330px] h-full w-full sm:max-w-[250px] bg-[#343232] animate-pulse rounded"></div>

                <div className="flex flex-col gap-4 w-full">
                    <div className="h-[40px] w-[60%] bg-[#343232] animate-pulse rounded"></div>
                    <div className="h-[20px] w-[30%] bg-[#343232] animate-pulse rounded"></div>
                </div>
            </div>

            <div className='sm:px-6 px-3 flex flex-col gap-10'>
                <Loading loadingCount={20} />
                <Loading loadingCount={20} />
                <Loading loadingCount={20} />
            </div>
        </div>
    )
}

export default Loading4;

import React from 'react'
import Loading from './Loading'

const Loading3 = () => {
  return (
    <div className='flex flex-col gap-10'>

      <div className='w-full h-[300px] bg-[#1f1f1f] animate-pulse relative flex flex-col'>
        <div className='absolute bottom-18 left-5 h-[40px] w-[600px] bg-[#343232] animate-pulse rounded'></div>
        <div className='absolute bottom-6 left-5 h-[20px] w-[200px] bg-[#343232] animate-pulse rounded'></div>
      </div>
      <div className='flex flex-col gap-6 px-12'>
        {new Array(8).fill(null).map((_, index) => {
          return <div key={index} className='flex justify-between w-full'>
            <div className='flex items-center gap-2 max-w-[70%] w-full'>
              <span className='h-10 w-10 bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <span className='h-10 w-10 bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <div className='flex flex-col gap-2'>
                <span className='h-4 w-[350px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
                <span className='h-4 w-[200px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              </div>
            </div>
            <div className='flex items-center justify-center gap-8 max-w-[30%] w-full'>
              <span className='h-5 w-[100px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <span className='h-5 w-[100px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <span className='h-5 w-[100px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
            </div>
          </div>
        })}
      </div>
      <div className='mt-10 px-8'>
        <Loading loadingCount={20} />
      </div>
    </div>
  )
}

export default Loading3;

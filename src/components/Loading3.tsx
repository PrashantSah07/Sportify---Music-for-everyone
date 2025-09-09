import React from 'react'
import Loading from './Loading'

const Loading3 = () => {
  return (
    <div className='flex flex-col gap-10'>

      <div className='w-full h-[300px] bg-[#1f1f1f] animate-pulse relative flex flex-col'>
        <div className='absolute bottom-18 sm:left-5 left-3 h-[40px] xl:w-[600px] sm:w-[400px] w-[80%] bg-[#343232] animate-pulse rounded'></div>
        <div className='absolute bottom-6 sm:left-5 left-3 h-[20px] sm:w-[200px] w-[100px] bg-[#343232] animate-pulse rounded'></div>
      </div>
      <div className='flex flex-col gap-6 lg:px-12 sm:px-6 px-3'>
        {new Array(8).fill(null).map((_, index) => {
          return <div key={index} className='flex justify-between w-full'>
            <div className='flex items-center gap-2 max-w-[70%] w-full'>
              <span className='h-10 w-10 hidden lg:flex bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <span className='h-10 w-10 bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <div className='flex flex-col gap-2'>
                <span className='h-4 xl:w-[350px] sm:w-[250px] w-[150px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
                <span className='h-4 xl:w-[200px] sm:w-[100px] w-[50px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              </div>
            </div>
            <div className='flex items-center xl:justify-center justify-end gap-8 max-w-[30%] w-full'>
              <span className='hidden lg:flex h-5 w-[100px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <span className='hidden lg:flex h-5 w-[100px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
              <span className='h-5 xl:w-[100px] w-[20px] bg-[#1f1f1f] animate-pulse rounded-sm'></span>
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

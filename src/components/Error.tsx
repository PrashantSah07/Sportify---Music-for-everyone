import React from 'react'

const Error = () => {
    return (
        <div className='flex items-center justify-center flex-col gap-2 min-h-[70vh]'>
            <svg data-encore-id="icon" role="img" aria-hidden="true" className="w-16 h-16 text-white" fill='currentColor' viewBox="0 0 24 24"><path d="M14.86 1.589a1 1 0 0 1 .366 1.366L4.204 22.045a1 1 0 1 1-1.732-1l1.74-3.013A7 7 0 0 1 7.764 5h3.97l1.758-3.045a1 1 0 0 1 1.367-.366zm-4.28 5.41H7.766A5 5 0 0 0 5.21 16.3L10.58 7zm10.582-5.41a1 1 0 0 1 .366 1.366l-1.74 3.013A7 7 0 0 1 16.236 19h-3.97l-1.758 3.045a1 1 0 1 1-1.733-1l11.022-19.09a1 1 0 0 1 1.366-.366zm-7.743 15.41h2.816a5 5 0 0 0 2.554-9.3z"></path></svg>
            <h1 className='sportifyBold text-[28px] text-center'>Not Available while you're offline.</h1>
        </div>
    )
}

export default Error;

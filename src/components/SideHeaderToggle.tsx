import React from 'react'

type SideHeaderToggle = {
    show?: boolean,
    toggle: boolean,
    setToggle: any,
}

const SideHeaderToggle: React.FC<SideHeaderToggle> = ({ show, toggle, setToggle }) => {

    if (!show) return;

    return (
        <div className='fixed top-0 hidden md:flex items-center z-10 w-full bg-[#000000] py-2'>
            <div className='rounded-sm bg-[#121212] pl-6 text-white w-full py-3'>
                <svg width="24" height="24" fill="white" viewBox="0 0 24 24" className='cursor-pointer' onClick={() => setToggle(!toggle)}>
                    <path fill="var(--color-icon)" fillRule="evenodd" d="M10 7h8a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-8zM9 7H6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h3zM4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" clipRule="evenodd">
                    </path>
                </svg>
            </div>
        </div>
    )
}

export default SideHeaderToggle;

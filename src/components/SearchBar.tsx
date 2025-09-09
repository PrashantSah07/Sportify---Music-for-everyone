import React, { useEffect, useState } from 'react'

import { LuSearch } from 'react-icons/lu';
import { motion } from 'framer-motion'
import { addInputValue } from '@/redux/slices/inputSlice';
import { useDispatch } from 'react-redux';


type searchProps = {
    toggle: boolean,
    setToggle: any,
    showCard: boolean,
    setShowCard: any,
}

const SearchBar: React.FC<searchProps> = ({ toggle, setToggle, showCard, setShowCard }) => {
    const dispatch = useDispatch();
    const [show, setShow] = useState(false);
    const [query, setQuery] = useState('');

    const handleChange = (e: any) => {
        setQuery(e.target.value);
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.trim() !== "") {
                dispatch(addInputValue(query));
            }
        }, 500);

        return () => clearTimeout(timer);
    })

    return (
        <>
            <div className='py-2 flex items-center md:justify-between justify-center sm:px-5 px-3'>
                <button className='hidden md:flex '><svg width="24" height="24" fill="white" viewBox="0 0 24 24" className='cursor-pointer' onClick={() => setToggle(!toggle)}>
                    <path fill="var(--color-icon)" fillRule="evenodd" d="M10 7h8a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-8zM9 7H6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h3zM4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" clipRule="evenodd">
                    </path>
                </svg>
                </button>
                <div className='hover:bg-[#2f2e2e] transition-all hover:outline-1 outline-[#ffffff67] duration-500 relative flex items-center bg-[#1f1f1f] justify-center gap-3 max-w-[480px] w-full rounded-full' onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
                    <LuSearch className='absolute left-3 text-gray-400' size={24} />
                    <input className='sportifyLight text-[#fff] placeholder:text-[#c5c2c2] w-full h-full py-3 rounded-full pr-10 pl-12' type="text" name='' id='' value={query} placeholder='What do you want to play?' onChange={(e) => handleChange(e)} />
                    {show && !query && <motion.div className='text-[16px] sportifyLight hidden sm:flex items-center gap-1 absolute right-35'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        exit={{ opacity: 0 }}>
                        <span className='px-2 rounded-sm border border-[#756f6f]'>Ctrl</span>
                        <span className='px-2 rounded-sm border border-[#756f6f]'>K</span>
                    </motion.div>
                    }
                    <button className='px-2 border-l absolute right-2 border-gray-400' onClick={() => setShowCard(true)}>
                        <svg data-encore-id="icon" fill='currentColor' role="img" aria-hidden="true" className="text-white hover:scale-[1.05] duration-200 w-6 h-6" viewBox="0 0 24 24"><path d="M4 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4H4zM1.513 9.37A1 1 0 0 1 2.291 9H21.71a1 1 0 0 1 .978 1.208l-2.17 10.208A2 2 0 0 1 18.562 22H5.438a2 2 0 0 1-1.956-1.584l-2.17-10.208a1 1 0 0 1 .201-.837zM12 17.834c1.933 0 3.5-1.044 3.5-2.333s-1.567-2.333-3.5-2.333S8.5 14.21 8.5 15.5s1.567 2.333 3.5 2.333z"></path></svg>
                    </button>
                </div>
                <span></span>
            </div>
        </>
    )
}

export default SearchBar;

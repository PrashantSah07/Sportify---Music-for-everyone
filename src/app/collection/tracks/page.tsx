'use client'
import SideHeader from '@/components/SideHeader'
import SideHeaderToggle from '@/components/SideHeaderToggle';
import React, { useState } from 'react'

const page = () => {
    const [toggle, setToggle] = useState(false);
    return (
        <div className='flex gap-2'>
            <SideHeader toggle={toggle} />
            <div>
                <SideHeaderToggle toggle={toggle} setToggle={setToggle} />
                <h1>Liked Songs</h1>
            </div>
        </div>
    )
}

export default page

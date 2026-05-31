import React, { useState } from 'react'
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
const DarkMode = () => {
    const [mode, SetMode] = useState("day")
    return (
        <div className='flex gap-2 mt-4'>
            <MdLightMode size={20} className='text-yellow-500' />

            <div
                onClick={() => SetMode(prev => !prev)}
                className={`w-12 h-6 rounded-full flex items-center px-1 cursor-pointer transition-all duration-1000
          ${mode ? 'bg-gray-700' : 'bg-yellow-500'}`}
            >

                <div className={`w-4 h-4 rounded-full bg-white shadow transition-all duration-300
          ${mode ? 'translate-x-6' : 'translate-x-0'}`}
                />
            </div>

            <MdDarkMode size={20} className='text-gray-700' />
        </div>
    )
}

export default DarkMode
import React, { useState } from 'react'
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

const Password = () => {
    const [show, SetShow] = useState(false)
   
    return (
        <div>
            <div className='relative flex bg-gray-300 cursor-pointer w-[200px] mt-4 p-3 rounded-lg' >
                <input type={show ? "text" : "password"} className='outline-none bg-transparent w-full pr-6'/>
                <button className='absolute right-3 cursor-pointer' onClick={()=>SetShow(prev => !prev)}>{show ? <FaRegEye /> : <FaRegEyeSlash />}</button>
            </div>

        </div>
    )
}

export default Password
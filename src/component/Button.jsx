import React, { useState } from 'react'
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";

const Button = () => {
    const [counter, SetCounter] = useState(0)

    const increment = () => {
        SetCounter(counter + 1)
    }

    const decrement = () => {
        if (counter>0) {
            SetCounter(counter - 1)
        } 
    }
    return (
        <div >
            <button className='flex items-center justify-center gap-4 py-6 bg-gray-700 rounded-xl '>
                <div className='flex px-8 items-center justify-center' onClick={increment}>
                    <FaPlus  className='text-green-500 text-xl' />
                </div >
                <div className='text-white text-lg font-bold'>
                    Count:{counter}
                </div>
                <div className='flex px-8 items-center justify-center' onClick={decrement}>
                    <FiMinus className='text-red-500 text-xl'/>
                </div>
            </button>
        </div>
    )
}

export default Button
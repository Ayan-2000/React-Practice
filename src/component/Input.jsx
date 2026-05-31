import React, { useState } from 'react'

const Input = () => {
    const [show, SetShow] = useState("");

    const showVal = (e) =>{
        SetShow(e.target.value)
    }
  return (
    <div className='gap-4 mt-4 flex'>
        <input type="text" onClick={showVal} className='items-center justify-center p-4 bg-gray-500 text-black rounded-xl hover:shadow-gray-400' />
        <div className='items-center justify-center bg-gray-300 font-bold rounded-xl p-4 '>
            {show}
        </div>
    </div>
  )
}

export default Input
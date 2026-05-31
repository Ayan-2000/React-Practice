import React from 'react'

const Background = ({ setColour }) => {

  return (
    <div>
        <div className=' flex gap-3 bg-gray-500 border-gray-500 rounded-xl mt-4 w-[200px] justify-between'>
            <button className='bg-red-400  rounded-xl p-2 items-center justify-center m-4 cursor-pointer hover:bg-red-500' onClick={() => setColour('red')}>
                Red
            </button>
            <button className='bg-blue-400  rounded-xl p-2 items-center justify-center m-4 cursor-pointer hover:bg-blue-500' onClick={() => setColour('blue')}>
                Blue
            </button>
        </div>
    </div>
  )
}

export default Background
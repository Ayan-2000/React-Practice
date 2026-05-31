import React,{useState} from 'react'


const CharacterCounter = () => {
    const [length, SetLength] = useState(0)
    const showLength = (e) => {
        SetLength(e.target.value)
    }
  return (
    <div className='mt-4'>
        <div className='bg-gray-500 border rounded-xl p-4 items-center justify-center w-100'>
            <input type="text" onClick={showLength} className='mb-2 outline-none bg-gray-300 rounded-xl p-4'/>
            <div className='bg-white text-black font-bold border rounded-xl p-4'>Characters: {length.length}</div>
        </div>
    </div>
  )
}

export default CharacterCounter
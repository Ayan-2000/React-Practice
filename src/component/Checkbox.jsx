import React,{useState} from 'react'

const Checkbox = () => {
    const [select, SetSelect] = useState(false)
  return (
    <div className='bg-gray-400 p-4 flex-col w-fit justify-center items-center rounded-xl mt-4'>
        <input type="checkbox" name="" id="" onChange={() => SetSelect(prev => !prev)} />
        <div className='font-bold'>
            {
                select ? "Task completed" : "Task Not completed"
            }
        </div>
    </div>
  )
}

export default Checkbox
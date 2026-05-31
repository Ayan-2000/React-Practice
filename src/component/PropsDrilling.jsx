import React from 'react'

const Child = ({name}) => {
  return (
    <div className='bg-gray-700 rounded-xl p-4 text-white w-fit'>
        Hello {name}
    </div>
  )
}

const PropsDrilling = () => {
  return (
    <div className='mt-4 '>
        <Child name="Ayan" />
    </div>
  )
}

export default PropsDrilling
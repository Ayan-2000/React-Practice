import React,{useState} from 'react'

const ToggleButton = () => {
    const[button, SetButton] = useState(true)

     const showButton =()=>{
        SetButton(prev => !prev)
    }
  return (
    <div>
        <button className={`p-4 items-center justify-center rounded-xl mt-4 cursor-pointer ${button ? 'bg-green-500' : 'bg-red-500'}`} onClick={showButton}>
            {button ? "On" : "Off"}
        </button>
    </div>
  )
}

export default ToggleButton
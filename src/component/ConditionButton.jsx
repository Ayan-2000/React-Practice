import React,{useState} from 'react'

const ConditionButton = () => {
    const [input, SetInput] = useState("")
    

    const showInput =(e) =>{
        SetInput(e.target.value)
    }
  return (
    <div>
        <div className='flex gap-4 items-center  bg-gray-300 rounded-xl p-4 mt-4 w-fit inline-flex '>
            <input type="text" onChange={showInput} className='bg-white outline-none p-4 rounded-xl items-center justify-center'/>
            <button disabled={input === ""} className={`p-4 items-center justify-center rounded-xl cursor-pointer ${input === "" ? "bg-green-300" : "bg-green-500"}`}>Submit</button>
        </div>
    </div>
  )
}

export default ConditionButton
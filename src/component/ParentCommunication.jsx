import React,{useState} from 'react'

const Child = ({senddata}) => {
    const arr = ["Apple_", "Orange_", "Pinapple_", "Guava "]
  return (
    <div>
        {
            arr.map((item, index) =>(
                <button
                key={index}
                onClick={()=>senddata(item)}
                >
                    {item}<br />
                </button>
            ))
        }
    </div>
  )
}

const Parent = () => {
    const [show, SetShow] = useState("")
  return (
    <div className='mt-4 bg-gray-400 justify-center w-fit p-4 rounded-xl'>
        <Child senddata={SetShow} />
        <p>{show}</p>
        
    </div>
  )
}

export default Parent